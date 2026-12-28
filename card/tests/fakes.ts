/** Pretend versions of what a call uses: Home Assistant's connection, the microphone and Web Audio. */
import { vi } from 'vitest';
import type { HomeAssistant } from '../src/client';

type Message = { type: string; id?: number; [key: string]: unknown };
type Receive = (message: never) => void;

/** Does what the frontend's websocket library does, down to writing the id into the message it is given. */
export class FakeConnection {
  connected = true;
  /** Everything sent with `sendMessage`. */
  sent: Message[] = [];
  subscribed: { message: Message; options: unknown }[] = [];
  /** Ids that were unsubscribed. */
  released: number[] = [];
  /** What the next subscription is refused with. */
  refusal: unknown = null;
  /** Events that arrive in the same batch as the answer to the subscription, so before its promise resolves. */
  early: Message[] = [];
  /** Whether it writes the id into the message, which the library does but does not promise. */
  writesId = true;
  private id = 40;
  private receive: Receive | null = null;
  private listeners = new Map<string, Set<() => void>>();

  subscribeMessage = async (receive: Receive, message: Message, options?: unknown) => {
    const id = ++this.id;
    if (this.writesId) message.id = id;
    this.subscribed.push({ message: { ...message, id }, options });
    if (this.refusal) throw this.refusal;
    this.receive = receive;
    for (const event of this.early) this.event(event);
    return async () => void this.released.push(id);
  };
  sendMessage = (message: Message) => {
    if (!this.connected) throw 3;
    message.id = ++this.id;
    this.sent.push(message);
  };
  addEventListener = (type: string, listener: () => void) => void this.listeners.set(type, (this.listeners.get(type) ?? new Set()).add(listener));
  removeEventListener = (type: string, listener: () => void) => void this.listeners.get(type)?.delete(listener);

  get listening(): number {
    return [...this.listeners.values()].reduce((sum, set) => sum + set.size, 0);
  }
  get callId(): number {
    return this.subscribed.at(-1)!.message.id!;
  }
  /** The microphone frames sent so far. */
  get frames(): Message[] {
    return this.sent.filter(({ type }) => type === 'constellation/audio');
  }
  /** Sends the card an event of its call. */
  event(message: Message): void {
    this.receive?.(message as never);
  }
  state = (state: string) => this.event({ type: 'state', state });
  drop(): void {
    this.connected = false;
    this.fire('disconnected');
  }
  /** The connection is back. */
  restore(): void {
    this.connected = true;
    this.fire('ready');
  }
  private fire(type: string): void {
    for (const listener of [...(this.listeners.get(type) ?? [])]) listener();
  }
}

export type FakeHass = HomeAssistant & { connection: FakeConnection; callWS: ReturnType<typeof vi.fn> };

export function makeHass(info: unknown = { configured: true, can_start: true, version: '0.1.0' }): FakeHass {
  const callWS = vi.fn(async () => {
    if (info instanceof Error || (info as { code?: unknown }).code) throw info;
    return info;
  });
  return { callWS, connection: new FakeConnection(), themes: {}, user: { is_admin: true } } as unknown as FakeHass;
}

class Param {
  value = 1;
  setValueAtTime = () => this;
  linearRampToValueAtTime = () => this;
  exponentialRampToValueAtTime = () => this;
  setTargetAtTime = () => this;
}

export class FakeNode {
  gain = new Param();
  frequency = new Param();
  Q = new Param();
  buffer: { duration: number; samples: Float32Array } | null = null;
  onended: (() => void) | null = null;
  startsAt: number | null = null;
  stopped = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  constructor(
    readonly context: FakeAudioContext,
    readonly kind: string,
  ) {
    context.nodes.push(this);
  }
  connect = (node: unknown) => node;
  disconnect = () => {};
  start(at = 0): void {
    this.startsAt = at;
    if (this.kind !== 'buffer' || !this.buffer) return;
    this.timer = setTimeout(() => this.onended?.(), (at + this.buffer.duration - this.context.currentTime) * 1000);
  }
  stop(at?: number): void {
    if (at !== undefined) return;
    this.stopped = true;
    clearTimeout(this.timer);
  }
  getFloatTimeDomainData = (into: Float32Array) => void into.fill(this.kind === 'analyser' ? 0.5 : 0);
}

export class FakeAudioContext {
  static made: FakeAudioContext[] = [];
  /** The browser never lets one start. */
  static blocked = false;
  static badWorklet = false;
  state = 'suspended';
  sampleRate = 48_000;
  destination = {};
  onstatechange: (() => void) | null = null;
  nodes: FakeNode[] = [];
  private readonly from = performance.now();
  constructor() {
    FakeAudioContext.made.push(this);
  }
  get currentTime(): number {
    return (performance.now() - this.from) / 1000;
  }
  resume = vi.fn(async () => {
    if (FakeAudioContext.blocked) return new Promise<void>(() => {});
    this.state = 'running';
  });
  suspend = async () => void (this.state = 'suspended');
  close = vi.fn(async () => void (this.state = 'closed'));
  audioWorklet = {
    addModule: async () => {
      if (FakeAudioContext.badWorklet) throw new Error('The worklet did not load.');
    },
  };
  createGain = () => new FakeNode(this, 'gain');
  createAnalyser = () => Object.assign(new FakeNode(this, 'analyser'), { fftSize: 2048 });
  createBiquadFilter = () => new FakeNode(this, 'filter');
  createOscillator = () => new FakeNode(this, 'tone');
  createMediaStreamSource = () => new FakeNode(this, 'microphone');
  createBufferSource = () => new FakeNode(this, 'buffer');
  createBuffer = (_: number, length: number, rate: number) => {
    const samples = new Float32Array(length);
    return { duration: length / rate, samples, getChannelData: () => samples, copyToChannel: (from: Float32Array) => samples.set(from) };
  };
  /** The reply audio put on this context, in order. */
  get played(): FakeNode[] {
    return this.nodes.filter(({ kind, startsAt }) => kind === 'buffer' && startsAt !== null);
  }
}

export class FakeWorkletNode {
  static latest: FakeWorkletNode;
  port: { onmessage: ((event: { data: ArrayBuffer }) => void) | null } = { onmessage: null };
  constructor() {
    FakeWorkletNode.latest = this;
  }
  connect = (node: unknown) => node;
  disconnect = () => {};
  /** The audio thread has a chunk of microphone ready. */
  post(samples = 2400, value = 1): void {
    this.port.onmessage?.({ data: new Int16Array(samples).fill(value).buffer });
  }
}

export class FakeTrack {
  stopped = false;
  readyState = 'live';
  private onEnded = () => {};
  stop = () => void (this.stopped = true);
  addEventListener = (_: 'ended', listener: () => void) => void (this.onEnded = listener);
  /** The device was unplugged, or the permission taken back. */
  die(): void {
    this.readyState = 'ended';
    this.onEnded();
  }
}

export type Microphone = {
  tracks: FakeTrack[];
  getUserMedia: ReturnType<typeof vi.fn>;
  /** Makes the next requests fail, as the browser would. */
  refuse(name: string): void;
  /** Leaves the browser's question open until `answer` is called. */
  ask(): { answer(prepare?: (track: FakeTrack) => void): void };
};

/** Puts the pretend audio in place of the browser's. Undo with `vi.unstubAllGlobals()`. */
export function stubAudio(): Microphone {
  FakeAudioContext.made = [];
  FakeAudioContext.blocked = FakeAudioContext.badWorklet = false;
  const tracks: FakeTrack[] = [];
  const give = () => {
    const track = new FakeTrack();
    tracks.push(track);
    return { getTracks: () => [track] };
  };
  const getUserMedia = vi.fn(async (_: unknown): Promise<unknown> => give());
  vi.stubGlobal('AudioContext', FakeAudioContext);
  vi.stubGlobal('AudioWorkletNode', FakeWorkletNode);
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia } });
  vi.stubGlobal('isSecureContext', true);
  return {
    tracks,
    getUserMedia,
    refuse: (name) => void getUserMedia.mockRejectedValue(Object.assign(new Error(name), { name })),
    ask() {
      let answer = (_?: (track: FakeTrack) => void) => {};
      getUserMedia.mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            answer = (prepare) => {
              const stream = give();
              prepare?.(tracks.at(-1)!);
              resolve(stream);
            };
          }),
      );
      return { answer: (prepare) => answer(prepare) };
    },
  };
}

/** `seconds` of reply audio, as it comes over the connection. */
export function speech(seconds: number): string {
  return btoa('\x10\x02'.repeat(Math.round(seconds * 24_000)));
}

/** Lets promises that are ready settle, without moving the clock. */
export async function settle(): Promise<void> {
  for (let i = 0; i < 20; i++) await Promise.resolve();
}
