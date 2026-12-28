/**
 * The card's sounds: a soft swell as a shape comes, changes and goes, and two
 * notes as a call starts and ends. All of it is made here with Web Audio, well
 * under the level of the voice. The numbers to tune are in the tables.
 */

/** How loud the sounds are, in the order the switch goes through them. */
export const VOLUMES = ['off', 'low', 'medium', 'high'] as const;
export type Volume = (typeof VOLUMES)[number];
/** Peak levels in dB below full scale, as measured: of a shape's entry, and of the call sounds, which are never above -12. */
export const LEVELS: Record<Exclude<Volume, 'off'>, { shape: number; call: number }> = {
  low: { shape: -28, call: -20 },
  medium: { shape: -22, call: -16 },
  high: { shape: -14, call: -12 },
};
/** How much further down shape sounds go while the voice is heard. The voice is what calls them up, so that is most of the time. */
export const DUCK_DB = -4;
export const amplitude = (db: number): number => 10 ** (db / 20);

/** What a shape is about, which picks its pair of notes. */
export type Family =
  | 'money'
  | 'time'
  | 'weather'
  | 'home'
  | 'tools'
  | 'mail'
  | 'media'
  | 'data'
  | 'good news'
  | 'warning'
  | 'play'
  | 'travel';

/** The two notes of each family in Hz, and their level against the others. */
export const TONES: Record<Family, { pair: readonly [number, number]; level: number }> = {
  money: { pair: [523.25, 659.26], level: 1 },
  time: { pair: [440, 587.33], level: 1 },
  weather: { pair: [554.37, 698.46], level: 0.9 },
  home: { pair: [349.23, 523.25], level: 1 },
  tools: { pair: [392, 493.88], level: 1 },
  mail: { pair: [587.33, 739.99], level: 0.9 },
  media: { pair: [466.16, 698.46], level: 0.9 },
  data: { pair: [493.88, 739.99], level: 0.9 },
  'good news': { pair: [523.25, 783.99], level: 0.9 },
  // Lower and dimmer than the rest, and not an alarm.
  warning: { pair: [293.66, 349.23], level: 0.6 },
  play: { pair: [440, 659.26], level: 1 },
  travel: { pair: [392, 587.33], level: 1 },
};

/**
 * Peaks are gains on top of the levels above, and times are in seconds. Filtering takes
 * a good part of the air and the notes away, so the peaks of one sound add up to more
 * than 1. Rendered, an entry and the call sounds come out at their levels.
 */
type Air = { from: number; to: number; seconds: number; attack: number; peak: number };
type Notes = { starts: readonly [number, number]; seconds: number; attack: number; peak: number };
export type Kind = 'enter' | 'morph' | 'exit';
export const SHAPE_SOUNDS: Record<Kind, { air: Air; notes?: Notes }> = {
  enter: {
    air: { from: 300, to: 1500, seconds: 0.9, attack: 0.5, peak: 0.75 },
    notes: { starts: [0.15, 0.4], seconds: 0.8, attack: 0.08, peak: 0.56 },
  },
  morph: {
    air: { from: 450, to: 1100, seconds: 0.55, attack: 0.25, peak: 0.55 },
    notes: { starts: [0.05, 0.2], seconds: 0.5, attack: 0.06, peak: 0.45 },
  },
  exit: { air: { from: 1200, to: 280, seconds: 0.8, attack: 0.15, peak: 1.6 } },
};
const CALL_NOTES: Notes = { starts: [0, 0.16], seconds: 0.5, attack: 0.03, peak: 0.7 };
export const CALL_SOUNDS: Record<'ready' | 'ended', readonly [number, number]> = {
  ready: [523.25, 783.99],
  ended: [783.99, 523.25],
};

/** How long a sound takes to give way to the next, or to a switch. */
export const FADE_S = 0.08;
/** Shape sounds heard at once. */
export const MOST_AT_ONCE = 2;
/** How quickly ducking comes and goes: the time to cover two thirds of the way. */
const DUCK_S = 0.05;
/** How narrow the band of air is. */
const AIR_Q = 0.8;
/** Notes lose what is this many times above them, which leaves a soft tone. */
const NOTE_CUT = 2.5;
const NOISE_S = 2;

/** How long a context may take to start before a sound is left out, as it would come too late. */
export const WAKE_MS = 800;

/** Where the chosen volume is kept in the browser. */
const VOLUME_KEY = 'constellation-sounds';

/** Everything one AudioContext needs. `asleep` is from when it was told to rest until it runs again. */
type Graph = { context: AudioContext; shapes: GainNode; calls: GainNode; noise: AudioBuffer; asleep: boolean };
/** A sound being heard. */
type Playing = { out: GainNode; sources: AudioScheduledSourceNode[]; ends: number; fading: boolean };

export function createSfx(deps: {
  /** Makes a context for sounds outside a call. */
  makeContext: () => AudioContext;
  /** The card cannot be seen, so nothing is played. */
  hidden: () => boolean;
  /** Motion is paused, so shapes come and go without a sound. */
  still: () => boolean;
  /** Where the volume is remembered, or null if the browser will not allow it. */
  storage: Pick<Storage, 'getItem' | 'setItem'> | null;
  /** The browser will not let sound start, even after a click or a key, or now it does. */
  onBlocked?: (blocked: boolean) => void;
}) {
  /** Blocked storage throws, and then the volume is simply not remembered. */
  function remembered(): string | null {
    try {
      return deps.storage?.getItem(VOLUME_KEY) ?? null;
    } catch {
      return null;
    }
  }
  function remember(value: Volume): void {
    try {
      deps.storage?.setItem(VOLUME_KEY, value);
    } catch {
      // Nothing to do: it lasts until the page is closed.
    }
  }

  const kept = remembered();
  let volume: Volume = VOLUMES.find((name) => name === kept) ?? 'medium';
  let blocked = false;
  /** The user has clicked or pressed a key, so the browser allows sound. */
  let allowed = false;
  let ducked = false;
  /** The call's, while there is one. */
  let shared: Graph | null = null;
  let own: Graph | null = null;
  let rest: ReturnType<typeof setTimeout> | undefined;
  let shapes: Playing[] = [];
  let calls: Playing[] = [];

  /** Where the levels are taken from. Off keeps the last ones, for what is still fading. */
  let levels = LEVELS[volume === 'off' ? 'medium' : volume];
  const shapeLevel = () => amplitude(levels.shape + (ducked ? DUCK_DB : 0));

  /** Brings every bus to where it should now be. */
  function level(): void {
    for (const each of [shared, own]) {
      each?.shapes.gain.setTargetAtTime(shapeLevel(), each.context.currentTime, DUCK_S);
      each?.calls.gain.setTargetAtTime(amplitude(levels.call), each.context.currentTime, DUCK_S);
    }
  }

  function block(value: boolean): void {
    if (blocked === value) return;
    blocked = value;
    deps.onBlocked?.(value);
  }

  function build(context: AudioContext): Graph {
    const bus = (level: number) => {
      const gain = context.createGain();
      gain.gain.value = level;
      gain.connect(context.destination);
      return gain;
    };
    const noise = context.createBuffer(1, NOISE_S * context.sampleRate, context.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return { context, shapes: bus(shapeLevel()), calls: bus(amplitude(levels.call)), noise, asleep: false };
  }

  /** Counts the tries to start our own context, so that only the latest says whether it is blocked. */
  let tries = 0;

  /**
   * Plays on the call's context, which is known to run, or on our own once it does.
   * Nothing is ever put on one that is not running: its clock stands still, so
   * sounds would pile up there and all be heard at once, or never.
   */
  function play(sound: (at: Graph) => void = () => {}): void {
    if (volume === 'off' || !allowed) return;
    if (shared?.context.state === 'running') return sound(shared);
    try {
      own ??= build(deps.makeContext());
    } catch {
      return;
    }
    const mine = own;
    clearTimeout(rest);
    if (mine.context.state === 'running' && !mine.asleep) return sound(mine);
    const mineTry = ++tries;
    let late = false;
    const started = () => {
      if (mine.context.state !== 'running') return;
      clearTimeout(giveUp);
      mine.asleep = false;
      block(false);
      if (late || volume === 'off') return settle(mine);
      sound(mine);
    };
    // A browser that blocks sound never answers this, so the wait has an end.
    const giveUp = setTimeout(() => {
      late = true;
      if (volume !== 'off' && mineTry === tries && mine.context.state !== 'running') block(true);
    }, WAKE_MS);
    const waking = mine.context.resume();
    if (mine.context.state === 'running') started();
    else void waking.then(started).catch(() => {});
  }

  /** From silence up to `peak`, then down in two slopes to silence again. */
  function envelope(context: AudioContext, start: number, seconds: number, attack: number, peak: number): GainNode {
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(peak, start + attack);
    gain.gain.linearRampToValueAtTime(peak * 0.3, start + attack + (seconds - attack) * 0.5);
    gain.gain.linearRampToValueAtTime(0, start + seconds);
    return gain;
  }

  function filter(context: AudioContext, type: BiquadFilterType, frequency: number, q: number): BiquadFilterNode {
    const node = context.createBiquadFilter();
    node.type = type;
    node.frequency.value = frequency;
    node.Q.value = q;
    return node;
  }

  function addAir({ context, noise }: Graph, playing: Playing, air: Air): void {
    const start = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const band = filter(context, 'bandpass', air.from, AIR_Q);
    band.frequency.setValueAtTime(air.from, start);
    band.frequency.exponentialRampToValueAtTime(air.to, start + air.seconds);
    source.connect(band).connect(envelope(context, start, air.seconds, air.attack, air.peak)).connect(playing.out);
    begin(playing, source, start, start + air.seconds);
  }

  function addNotes({ context }: Graph, playing: Playing, pair: readonly number[], notes: Notes, level = 1): void {
    pair.forEach((pitch, i) => {
      const start = context.currentTime + notes.starts[i]!;
      const tone = context.createOscillator();
      tone.type = 'triangle';
      tone.frequency.value = pitch;
      tone
        .connect(filter(context, 'lowpass', pitch * NOTE_CUT, 0.5))
        .connect(envelope(context, start, notes.seconds, notes.attack, notes.peak * level))
        .connect(playing.out);
      begin(playing, tone, start, start + notes.seconds);
    });
  }

  function begin(playing: Playing, source: AudioScheduledSourceNode, start: number, end: number): void {
    source.start(start);
    // A little after its envelope has reached nothing.
    source.stop(end + 0.02);
    playing.sources.push(source);
    playing.ends = Math.max(playing.ends, end);
  }

  function open({ context }: Graph, bus: GainNode): Playing {
    const out = context.createGain();
    out.connect(bus);
    return { out, sources: [], ends: 0, fading: false };
  }

  function fade(playing: Playing): void {
    if (playing.fading) return;
    playing.fading = true;
    const now = playing.out.context.currentTime;
    playing.out.gain.setValueAtTime(1, now);
    playing.out.gain.linearRampToValueAtTime(0, now + FADE_S);
    playing.ends = Math.min(playing.ends, now + FADE_S);
    for (const source of playing.sources) source.stop(now + FADE_S + 0.02);
  }

  const heard = (list: Playing[]) => list.filter(({ out, ends }) => ends > out.context.currentTime);

  /** Lets our own context rest once its sounds are over. */
  function settle(at: Graph): void {
    if (at !== own) return;
    const { context } = at;
    const ends = Math.max(context.currentTime, ...[...heard(shapes), ...heard(calls)].filter(({ out }) => out.context === context).map((playing) => playing.ends));
    clearTimeout(rest);
    rest = setTimeout(() => {
      at.asleep = true;
      void context.suspend().catch(() => {});
    }, (ends - context.currentTime + 0.5) * 1000);
  }

  function shapeSound(at: Graph, kind: Kind, family: Family | null): void {
    shapes = heard(shapes);
    if (shapes.length >= MOST_AT_ONCE) return;
    for (const playing of shapes) fade(playing);
    const playing = open(at, at.shapes);
    const { air, notes } = SHAPE_SOUNDS[kind];
    addAir(at, playing, air);
    if (notes && family) addNotes(at, playing, TONES[family].pair, notes, TONES[family].level);
    shapes.push(playing);
    settle(at);
  }

  /** Fades out whatever is being heard. */
  function hush(): void {
    for (const playing of [...heard(shapes), ...heard(calls)]) fade(playing);
  }

  function setVolume(next: Volume): void {
    volume = next;
    remember(next);
    hush();
    if (next === 'off') return block(false);
    levels = LEVELS[next];
    level();
    // A taste of it, to tell at once whether these speakers can be heard. It is asked for, so it plays with motion paused.
    play((at) => shapeSound(at, 'enter', 'home'));
  }

  return {
    get volume() {
      return volume;
    },
    /** On to the next position of the switch, with a sample of how loud it is. */
    cycle: (): void => setVolume(VOLUMES[(VOLUMES.indexOf(volume) + 1) % VOLUMES.length]!),
    /** The user has clicked or pressed a key. Starts our context, which a browser lets happen only now, or tries again. */
    allow(): void {
      if (allowed && !blocked && own && (own.asleep || own.context.state === 'running')) return;
      allowed = true;
      play(settle);
    },
    hush,
    /** Fades out shape sounds only, as motion is paused. */
    hushShapes(): void {
      for (const playing of heard(shapes)) fade(playing);
    },
    /** Uses the call's context from now on, or our own again if null. */
    share(context: AudioContext | null): void {
      hush();
      shared = context && build(context);
    },
    /** The voice has started or stopped being heard. */
    setVoice(speaking: boolean): void {
      ducked = speaking;
      level();
    },
    /** A shape is coming, taking another's place, or leaving. `family` is of the one coming. */
    shape(kind: Kind, family: Family | null): void {
      if (!deps.hidden() && !deps.still()) play((at) => shapeSound(at, kind, family));
    },
    /** The call is ready to talk on, or has ended. This is heard with motion paused as well. */
    call(what: keyof typeof CALL_SOUNDS): void {
      if (deps.hidden()) return;
      play((at) => {
        const playing = open(at, at.calls);
        addNotes(at, playing, CALL_SOUNDS[what], CALL_NOTES);
        calls = [...heard(calls), playing];
        settle(at);
      });
    },
  };
}
