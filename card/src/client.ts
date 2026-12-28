/** One live call: the microphone, the sound of the replies, and the subscription that carries both. */
import { AUDIO_RATE, CHUNK, fromPcm16 } from './audio';
import { createCallPhase, type CallPhase } from './callphase';
import type { Meters } from './core';
import { createCues } from './cues';
import { createMatcher, type Hit } from './keywords';
import { micWorkletUrl } from './mic-url';
import { SHAPES } from './shapes/index';

type Command = { type: string; id?: number; [key: string]: unknown };

/** The parts of the frontend's `hass` object that the card uses. */
export type HomeAssistant = {
  callWS<T>(message: Command): Promise<T>;
  connection: {
    readonly connected: boolean;
    sendMessage(message: Command): void;
    subscribeMessage<T>(receive: (event: T) => void, message: Command, options?: { resubscribe?: boolean }): Promise<() => Promise<void>>;
    addEventListener(type: 'ready' | 'disconnected', listener: () => void): void;
    removeEventListener(type: 'ready' | 'disconnected', listener: () => void): void;
  };
  user?: { is_admin: boolean };
  themes?: unknown;
  selectedTheme?: unknown;
};

/** What the integration sends during a call. */
type ServerEvent =
  | { type: 'state'; state: CallPhase }
  | { type: 'audio'; data: string }
  | { type: 'words'; text: string }
  | { type: 'reply_end' }
  | { type: 'interrupt' }
  | { type: 'ended'; reason: string };

export type CallEvents = {
  onState(phase: CallPhase): void;
  onWords(delta: string): void;
  /** A shape is called for, or with null none is any more. */
  onShape(id: string | null): void;
  onMeters(meters: Meters | null): void;
  /** The call is over or did not start, for a reason that `messageFor` has a sentence for. Always told, once, and last. */
  onEnded(reason: string): void;
};

/** How long a frame of microphone sound is. */
const FRAME_MS = (CHUNK / AUDIO_RATE) * 1000;
/** Looks without a frame from the microphone before silence takes its place. */
const QUIET_LOOKS = 3;
/** The most silence sent at once, as a page in the background only gets to look every second. */
const MOST_FRAMES = 10;
/** The integration ends a call after this long without a frame, so after a longer gap there is none to go on with. */
const GONE_MS = 10_000;
/** The longest that silence stands in for the microphone. After that nobody could be heard, and the call costs money. */
const MOST_SILENCE_MS = 10_000;
/** How long a browser may take to let sound start. */
const START_MS = 3000;
/** Held back before the first piece of a reply, so that a late second one leaves no gap. */
const LEAD_S = 0.1;

/** Why this page cannot make a call, or null if it can. */
export function unavailableReason(): 'insecure' | 'no_mic_api' | null {
  if (!window.isSecureContext) return 'insecure';
  return navigator.mediaDevices ? null : 'no_mic_api';
}

/** A start that failed, for a reason the user can be told. */
class StartError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

function micError(error: unknown): StartError {
  const name = (error as Error | null)?.name;
  if (name === 'NotAllowedError' || name === 'SecurityError') return new StartError('mic_refused');
  return new StartError(name === 'NotFoundError' ? 'no_mic' : 'mic_failed');
}

/** The reason in an error, which may be the answer to a command. */
export function reasonOf(error: unknown): string {
  const code = (error as { code?: unknown } | null)?.code ?? error;
  // The websocket library's own number for a lost connection.
  if (code === 3) return 'connection_lost';
  // Home Assistant only knows the commands once the integration has been set up.
  if (code === 'unknown_command') return 'not_configured';
  return typeof code === 'string' ? code : 'failed';
}

const toBase64 = (data: ArrayBuffer): string => btoa(String.fromCharCode(...new Uint8Array(data)));
const fromBase64 = (data: string): ArrayBuffer => Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer;
const SILENCE = toBase64(new ArrayBuffer(CHUNK * 2));

/** How loud what passes through a node is. */
function meter(node: AnalyserNode): () => number {
  const samples = new Float32Array(node.fftSize);
  return () => {
    node.getFloatTimeDomainData(samples);
    return Math.sqrt(samples.reduce((sum, sample) => sum + sample * sample, 0) / samples.length);
  };
}

/** Waits for sound to run, which a browser may refuse without ever saying so. */
async function running(context: AudioContext): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<void>((resolve) => (timer = setTimeout(resolve, START_MS)));
  await Promise.race([context.resume().catch(() => {}), late]);
  clearTimeout(timer);
  if (context.state !== 'running') throw new StartError('audio_blocked');
}

/** Joins the microphone to a worklet that posts it as frames to send. */
async function listen(context: AudioContext, stream: MediaStream, onFrame: (frame: ArrayBuffer) => void): Promise<() => number> {
  const url = micWorkletUrl();
  try {
    await context.audioWorklet.addModule(url);
  } finally {
    URL.revokeObjectURL(url);
  }
  const source = context.createMediaStreamSource(stream);
  const level = context.createAnalyser();
  const worklet = new AudioWorkletNode(context, 'mic');
  worklet.port.onmessage = ({ data }) => onFrame(data);
  source.connect(level);
  // It gives no sound of its own, but a browser may only run what leads to the speakers.
  source.connect(worklet).connect(context.destination);
  return meter(level);
}

/** Plays the pieces of the replies one after another. `onQuiet` is told when the last has been heard. */
function createPlayback(context: AudioContext, onQuiet: () => void) {
  const out = context.createAnalyser();
  out.connect(context.destination);
  const queue = new Set<AudioBufferSourceNode>();
  /** When the last piece in the queue ends. */
  let end = 0;
  return {
    level: meter(out),
    get busy() {
      return queue.size > 0;
    },
    add(samples: Float32Array<ArrayBuffer>): { at: number; seconds: number } {
      const buffer = context.createBuffer(1, samples.length, AUDIO_RATE);
      buffer.copyToChannel(samples, 0);
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(out);
      source.onended = () => {
        queue.delete(source);
        if (!queue.size) onQuiet();
      };
      const at = end > context.currentTime ? end : context.currentTime + LEAD_S;
      source.start(at);
      queue.add(source);
      end = at + buffer.duration;
      return { at, seconds: buffer.duration };
    },
    clear(): void {
      for (const source of queue) {
        source.onended = null;
        source.stop();
      }
      queue.clear();
      end = 0;
    },
  };
}

/**
 * Starts a call and gives a function that hangs up. Never rejects: a call that cannot start is one that ends, with
 * `onEnded`. Call it straight from a tap, or the browser may not let sound start. `signal` hangs up as well, and
 * can do so while the start is still under way.
 */
export async function startCall({ connection }: HomeAssistant, events: CallEvents, signal?: AbortSignal): Promise<() => void> {
  /** The library writes the id of the command into the message it is given, and the frames have to name that id. */
  const command: Command = { type: 'constellation/call' };
  let unsubscribe: (() => Promise<void>) | undefined;
  let stream: MediaStream | undefined;
  let context: AudioContext | undefined;
  let playback: ReturnType<typeof createPlayback> | undefined;
  let over = false;

  // Frames to Home Assistant.
  let live = false;
  let keeping: ReturnType<typeof setInterval> | undefined;
  let sentAt = 0;
  let quiet = 0;
  /** When the microphone last gave a frame. */
  let heardAt = 0;
  function send(data: string): void {
    sentAt = performance.now();
    try {
      connection.sendMessage({ type: 'constellation/audio', call: command.id, data });
    } catch {
      lost();
    }
  }
  /** Sends silence when the microphone gives nothing, as the integration ends a call that goes without frames. */
  function keepSending(): void {
    const gap = performance.now() - sentAt;
    if (gap > GONE_MS) return finish('no_audio');
    if (performance.now() - heardAt > MOST_SILENCE_MS) return finish('mic_lost');
    quiet += 1;
    if (quiet < QUIET_LOOKS) return;
    for (let i = Math.min(MOST_FRAMES, Math.floor(gap / FRAME_MS)); i > 0 && !over; i--) send(SILENCE);
  }
  function onFrame(frame: ArrayBuffer): void {
    if (!live || over) return;
    quiet = 0;
    heardAt = performance.now();
    send(toBase64(frame));
  }

  // What the user sees follows what is heard, and the sound of a reply takes longer than its arrival.
  const phase = createCallPhase((next) => next && events.onState(next));
  /** Sound of a reply has come, and the integration has not said that it is complete. */
  let unfinished = false;
  let working = false;
  const tellSpeaking = () => phase.setSpeaking(unfinished || !!playback?.busy);

  // The shapes its words call for.
  const matcher = createMatcher(SHAPES);
  const cues = createCues<Hit>({
    now: () => context?.currentTime ?? 0,
    show: ({ id, off }) => {
      if (!off) events.onShape(id);
    },
  });
  /** Characters of the reply so far. */
  let read = 0;
  function beginReply(): void {
    if (!cues.between) return;
    matcher.clear();
    read = 0;
    cues.begin();
  }
  /** Weak hits are left out: the sphere takes everything it is given for a sure sign. */
  const cue = (hits: Hit[]) => hits.filter(({ strong }) => strong).forEach((hit) => cues.add(hit, hit.at));

  function onState(state: CallPhase): void {
    if (state === 'connecting') return;
    if (!live) {
      live = true;
      sentAt = heardAt = performance.now();
      keeping = setInterval(keepSending, FRAME_MS);
      phase.live();
    }
    working = state === 'working';
    // What begins is told before what stops, or the user would be asked to talk for a moment in between.
    if (working) phase.setWorking(true);
    phase.setHearing(state === 'hearing');
    if (!working) phase.setWorking(false);
  }

  function receive(event: ServerEvent): void {
    switch (event.type) {
      case 'state':
        return onState(event.state);
      case 'audio': {
        const samples = fromPcm16(fromBase64(event.data));
        if (!samples.length || !playback) return;
        beginReply();
        const { at, seconds } = playback.add(samples);
        cues.sound(at, seconds);
        unfinished = true;
        return tellSpeaking();
      }
      case 'words':
        beginReply();
        read += event.text.length;
        cues.text(event.text.length);
        cue(matcher.push(event.text));
        return events.onWords(event.text);
      case 'reply_end':
        // A response that only used a tool has no words or sound, and the reply before it is complete already.
        if (!cues.between) {
          cue(matcher.flush());
          cues.complete(read);
          cues.finish();
        }
        unfinished = false;
        return tellSpeaking();
      case 'interrupt':
        playback?.clear();
        cues.clear();
        matcher.clear();
        // The state follows, but it must not say "start talking" in between. During work it stays as it is.
        if (!working) phase.setHearing(true);
        unfinished = false;
        return tellSpeaking();
      case 'ended':
        return finish(event.reason);
    }
  }

  const hangUp = () => finish('user');
  const lost = () => finish('connection_lost');
  const micLost = () => finish('mic_lost');
  function release(): void {
    for (const track of stream?.getTracks() ?? []) track.stop();
    // Also once Home Assistant has ended the call, or the connection keeps it.
    unsubscribe?.().catch(() => {});
    stream = unsubscribe = undefined;
  }
  /** Every end comes through here. The first reason counts. */
  function finish(reason: string): void {
    if (over) return;
    over = true;
    release();
    clearInterval(keeping);
    connection.removeEventListener('disconnected', lost);
    signal?.removeEventListener('abort', hangUp);
    cues.clear();
    playback?.clear();
    if (context) {
      context.onstatechange = null;
      context.close().catch(() => {});
    }
    phase.end();
    events.onMeters(null);
    events.onShape(null);
    events.onEnded(reason);
  }

  try {
    connection.addEventListener('disconnected', lost);
    signal?.addEventListener('abort', hangUp);
    phase.start();
    // The library would hold the start back and make it whenever the connection returns.
    if (!connection.connected) throw new StartError('connection_lost');
    // Made before anything is waited for, while the browser still counts this as the tap.
    const audio = (context = new AudioContext());
    audio.resume().catch(() => {});
    const microphone = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 };
    stream = await navigator.mediaDevices.getUserMedia({ audio: microphone }).catch((error) => {
      throw micError(error);
    });
    // It is unplugged, or the permission is taken back. That may have happened already.
    for (const track of stream.getTracks()) {
      track.addEventListener('ended', micLost);
      if (track.readyState === 'ended') micLost();
    }
    if (!over) await running(audio);
    if (!over) {
      const mic = await listen(audio, stream, onFrame);
      if (!over) {
        playback = createPlayback(audio, tellSpeaking);
        // A phone call or a lock screen can put it to sleep.
        audio.onstatechange = () => {
          if (audio.state !== 'running') audio.resume().catch(() => {});
        };
        events.onMeters({ voice: playback.level, mic });
        const onEvent = (event: ServerEvent) => {
          if (over) return;
          try {
            receive(event);
          } catch {
            // Better no call than one that is paid for and only half works.
            finish('failed');
          }
        };
        // Without `resubscribe: false` a connection that comes back would start a new call by itself.
        unsubscribe = await connection.subscribeMessage(onEvent, command, { resubscribe: false });
        // Without it no frame would be taken, in a call that is already paid for.
        if (typeof command.id !== 'number') finish('incompatible');
      }
    }
  } catch (error) {
    finish(reasonOf(error));
  }
  // It may have ended while something was on its way.
  if (over) release();
  return hangUp;
}
