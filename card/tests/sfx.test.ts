/** The card's sounds, on a pretend AudioContext that keeps every level it is given. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  amplitude,
  CALL_SOUNDS,
  createSfx,
  DUCK_DB,
  FADE_S,
  LEVELS,
  MOST_AT_ONCE,
  SHAPE_SOUNDS,
  TONES,
  VOLUMES,
  WAKE_MS,
  type Kind,
} from '../src/sfx';
const { shape: SHAPE_DB, call: CALL_DB } = LEVELS.medium;

type Step = { kind: 'set' | 'ramp' | 'aim'; to: number; at: number };
class Param {
  value = 1;
  steps: Step[] = [];
  setValueAtTime = (to: number, at: number) => void this.steps.push({ kind: 'set', to, at });
  linearRampToValueAtTime = (to: number, at: number) => void this.steps.push({ kind: 'ramp', to, at });
  exponentialRampToValueAtTime = this.linearRampToValueAtTime;
  setTargetAtTime = (to: number, at: number) => void this.steps.push({ kind: 'aim', to, at });
  /** The value at a time, for steps that were set or ramped to. */
  when(t: number): number {
    let [value, from] = [this.value, 0];
    for (const { kind, to, at } of this.steps) {
      if (kind === 'ramp' && at > t) return value + ((to - value) * (t - from)) / (at - from);
      if (at > t) break;
      [value, from] = [to, at];
    }
    return value;
  }
}
class Node {
  into: Node[] = [];
  constructor(
    readonly context: FakeContext,
    readonly kind: string,
  ) {
    context.nodes.push(this);
  }
  gain = new Param();
  frequency = new Param();
  Q = new Param();
  type = '';
  started = 0;
  stopped = Infinity;
  connect(node: Node): Node {
    this.into.push(node);
    return node;
  }
  start = (at: number) => void (this.started = at);
  stop = (at: number) => void (this.stopped = at);
}
class FakeContext {
  state = 'suspended';
  /** What it does when asked to start. */
  wake: 'at once' | 'soon' | 'never' = 'at once';
  sampleRate = 1000;
  currentTime = 0;
  nodes: Node[] = [];
  destination = {} as Node;
  resume = (): Promise<void> => {
    if (this.wake === 'never') return new Promise(() => {});
    if (this.wake === 'soon') {
      return new Promise((resolve) => setTimeout(() => ((this.state = 'running'), resolve()), 50));
    }
    this.state = 'running';
    return Promise.resolve();
  };
  suspend = async () => void (this.state = 'suspended');
  createGain = () => new Node(this, 'gain');
  createBiquadFilter = () => new Node(this, 'filter');
  createOscillator = () => new Node(this, 'tone');
  createBufferSource = () => new Node(this, 'air');
  createBuffer = (_: number, length: number) => ({ getChannelData: () => new Float32Array(length) });
  sources = () => this.nodes.filter(({ kind }) => kind === 'tone' || kind === 'air');
}

let context: FakeContext;
let made: number;
let hidden: boolean;
let still: boolean;
let notes: boolean[];
let kept: Map<string, string>;
const make = () =>
  createSfx({
    makeContext: () => ((made += 1), context as unknown as AudioContext),
    hidden: () => hidden,
    still: () => still,
    onBlocked: (blocked) => void notes.push(blocked),
    storage: { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => void kept.set(key, value) },
  });
let sfx: ReturnType<typeof make>;

beforeEach(() => {
  vi.useFakeTimers();
  context = new FakeContext();
  made = 0;
  hidden = still = false;
  notes = [];
  kept = new Map();
  sfx = make();
  sfx.allow();
});
afterEach(() => void vi.useRealTimers());

/** The gains a source passes through, on its way out: its envelope, its fade and its bus. */
function chain(source: Node): Node[] {
  const gains: Node[] = [];
  for (let node = source.into[0]!; node !== context.destination; node = node.into[0]!) {
    if (node.kind === 'gain') gains.push(node);
  }
  return gains;
}
/** The most a set of sources could add up to, each at its loudest possible, sampled every 5 ms. */
function peak(sources: Node[]): number {
  let most = 0;
  for (let t = 0; t < 2; t += 0.005) {
    let sum = 0;
    for (const source of sources) {
      const [envelope, , bus] = chain(source);
      if (t >= source.started && t <= source.stopped) sum += envelope!.gain.when(t) * bus!.gain.value;
    }
    most = Math.max(most, sum);
  }
  return most;
}
const db = (level: number) => 20 * Math.log10(level);
const shapesBus = () => context.nodes.find(({ kind }) => kind === 'gain')!;
const callsBus = () => context.nodes.filter(({ kind }) => kind === 'gain')[1]!;

describe('levels', () => {
  it.each([
    // The bare sum, in dB over the shapes' level. Filtering takes an entry down to about that level.
    ['enter', 4.5],
    ['morph', 2.5],
    ['exit', 4.5],
  ] as const)('keeps the loudest %s of a shape within its figure', (kind, over) => {
    sfx.shape(kind, 'home');
    expect(Math.max(...Object.values(TONES).map(({ level }) => level))).toBe(TONES.home.level);
    expect(db(peak(context.sources()))).toBeLessThanOrEqual(SHAPE_DB + over);
    expect(db(peak(context.sources()))).toBeGreaterThan(SHAPE_DB + over - 1.5);
  });

  it('plays the warning dimmer than the rest', () => {
    const level = (kind: Kind, family: keyof typeof TONES) => {
      context = new FakeContext();
      sfx = make();
      sfx.allow();
      sfx.shape(kind, family);
      return peak(context.sources());
    };
    expect(level('enter', 'warning')).toBeLessThan(level('enter', 'money'));
    const lowest = Math.min(...Object.values(TONES).map(({ pair }) => pair[0]));
    expect(TONES.warning.pair[0]).toBe(lowest);
  });

  it('plays the call sounds a little louder: two notes up, then two down', () => {
    sfx.call('ready');
    expect(db(peak(context.sources()))).toBeLessThanOrEqual(CALL_DB + 1);
    expect(db(peak(context.sources()))).toBeGreaterThan(SHAPE_DB);
    expect(context.sources().map((s) => s.frequency.value)).toEqual(CALL_SOUNDS.ready);
    expect(CALL_SOUNDS.ready[1]).toBeGreaterThan(CALL_SOUNDS.ready[0]);
    expect(CALL_SOUNDS.ended[1]).toBeLessThan(CALL_SOUNDS.ended[0]);
  });

  it('ducks shape sounds while the voice is heard, gradually, and brings them back', () => {
    sfx.shape('enter', 'money');
    const { gain } = shapesBus();
    expect(gain.value).toBeCloseTo(amplitude(SHAPE_DB));
    sfx.setVoice(true);
    expect(gain.steps.at(-1)).toMatchObject({ kind: 'aim' });
    expect(db(gain.steps.at(-1)!.to)).toBeCloseTo(SHAPE_DB + DUCK_DB);
    sfx.setVoice(false);
    expect(db(gain.steps.at(-1)!.to)).toBeCloseTo(SHAPE_DB);
  });

  it('starts out ducked on a context that is new while the voice is heard', () => {
    context = new FakeContext();
    sfx = make();
    sfx.setVoice(true);
    sfx.allow();
    sfx.shape('enter', 'money');
    expect(db(shapesBus().gain.value)).toBeCloseTo(SHAPE_DB + DUCK_DB);
  });
});

it('keeps the call sounds under the voice, in every position of the switch', () => {
  expect(Object.fromEntries(Object.entries(LEVELS).map(([name, { call }]) => [name, call]))).toEqual({ low: -20, medium: -16, high: -12 });
});

describe('every sound', () => {
  it.each(['enter', 'morph', 'exit', 'ready', 'ended'] as const)('comes and goes smoothly: %s', (what) => {
    if (what === 'ready' || what === 'ended') sfx.call(what);
    else sfx.shape(what, 'time');
    expect(context.sources().length).toBeGreaterThan(0);
    for (const source of context.sources()) {
      const { steps } = chain(source)[0]!.gain;
      expect(steps[0]).toEqual({ kind: 'set', to: 0, at: source.started });
      const top = steps.reduce((a, b) => (b.to > a.to ? b : a));
      const last = steps.at(-1)!;
      expect(top.at - source.started).toBeGreaterThanOrEqual(0.01);
      expect(last).toMatchObject({ kind: 'ramp', to: 0 });
      expect(last.at - top.at).toBeGreaterThanOrEqual(0.1);
      expect(source.stopped).toBeGreaterThan(last.at);
      // Air through a band, tones with their top taken off.
      expect(source.into[0]!.type).toBe(source.kind === 'air' ? 'bandpass' : 'lowpass');
    }
  });

  it('sweeps the air up for an entry and down for an exit', () => {
    expect(SHAPE_SOUNDS.enter.air.to).toBeGreaterThan(SHAPE_SOUNDS.enter.air.from);
    expect(SHAPE_SOUNDS.exit.air.to).toBeLessThan(SHAPE_SOUNDS.exit.air.from);
  });
});

describe('one after another', () => {
  // Sources run on for 20 ms after they have faded to nothing.
  const going = () => context.sources().filter(({ stopped }) => stopped - 0.0201 > context.currentTime);
  /** Sounds heard now: sources that share a fade. */
  const heard = () => new Set(going().map((s) => chain(s)[1])).size;

  it('fades the last shape sound out as the next begins', () => {
    sfx.shape('enter', 'money');
    const first = context.sources();
    context.currentTime = 0.3;
    sfx.shape('morph', 'mail');
    const { gain } = chain(first[0]!)[1]!;
    expect(gain.when(0.3)).toBe(1);
    expect(gain.when(0.3 + FADE_S)).toBe(0);
    expect(first.every(({ stopped }) => stopped >= 0.3 + FADE_S && stopped < 0.5)).toBe(true);
  });

  it('never has more than two shape sounds going, however fast they come', () => {
    for (let i = 0; i < 40; i++) {
      sfx.shape(i % 2 ? 'morph' : 'enter', 'data');
      expect(heard()).toBeLessThanOrEqual(MOST_AT_ONCE);
      context.currentTime += 0.03;
    }
    expect(heard()).toBeGreaterThan(0);
  });

  it('lets its own context rest when it has nothing to play', () => {
    sfx.shape('enter', 'money');
    expect(context.state).toBe('running');
    vi.advanceTimersByTime(3000);
    expect(context.state).toBe('suspended');
    context.currentTime = 2;
    sfx.shape('enter', 'money');
    expect([context.state, made]).toEqual(['running', 1]);
  });
});

describe('during a call', () => {
  it('uses the call’s context, and lets go of it with a fade', () => {
    const call = new FakeContext();
    call.state = 'running';
    sfx.share(call as unknown as AudioContext);
    sfx.shape('enter', 'money');
    expect(context.sources()).toEqual([]);
    expect(call.sources().length).toBe(3);
    sfx.share(null);
    const fade = call.sources()[0]!.into[0]!.into[0]!.into[0]!;
    expect(fade.gain.when(FADE_S)).toBe(0);
    sfx.call('ended');
    expect(made).toBe(1);
    expect(context.sources().length).toBe(2);
  });
});

describe('when there is to be no sound', () => {
  const all = () => {
    sfx.shape('enter', 'money');
    sfx.shape('exit', null);
    sfx.call('ready');
  };

  it('is silent when the page is hidden', () => {
    hidden = true;
    all();
    expect(context.sources()).toEqual([]);
  });

  it('plays the call sounds and no others when motion is paused', () => {
    still = true;
    all();
    expect(context.sources().map((s) => s.frequency.value)).toEqual(CALL_SOUNDS.ready);
    sfx.hushShapes();
    expect(chain(context.sources()[0]!)[1]!.gain.steps).toEqual([]);
  });

  it('makes no context before the user has clicked or pressed a key', () => {
    made = 0;
    sfx = make();
    all();
    expect(made).toBe(0);
    sfx.allow();
    sfx.allow();
    all();
    expect(made).toBe(1);
    expect(context.sources().length).toBeGreaterThan(0);
  });

  it('works where storage is blocked or there is no Web Audio', () => {
    const refuse = () => {
      throw new Error('blocked');
    };
    for (const storage of [null, { getItem: refuse, setItem: refuse }]) {
      const blocked = createSfx({ makeContext: refuse, hidden: () => false, still: () => false, storage });
      blocked.allow();
      expect(blocked.volume).toBe('medium');
      blocked.shape('enter', 'money');
      blocked.cycle();
      expect(blocked.volume).toBe('high');
    }
  });
});

describe('the switch', () => {
  it('goes through four positions, each remembered in this browser, from medium', () => {
    expect(VOLUMES).toEqual(['off', 'low', 'medium', 'high']);
    const seen = [sfx.volume];
    for (let i = 0; i < 4; i++) {
      sfx.cycle();
      seen.push(sfx.volume);
      expect(make().volume).toBe(sfx.volume);
    }
    expect(seen).toEqual(['medium', 'high', 'off', 'low', 'medium']);
  });

  it.each([['off', 'off'], ['low', 'low'], ['loud', 'medium']])('takes what was kept as %s for %s', (was, now) => {
    kept.set('constellation-sounds', was);
    expect(make().volume).toBe(now);
  });

  it('plays a sample at the new level, even with motion paused, and none on the way to off', () => {
    still = true;
    sfx.cycle();
    expect(context.sources()).toHaveLength(3);
    expect(db(shapesBus().gain.steps.at(-1)!.to)).toBeCloseTo(LEVELS.high.shape);
    expect(db(callsBus().gain.steps.at(-1)!.to)).toBeCloseTo(LEVELS.high.call);
    const before = context.sources();
    sfx.cycle();
    expect(sfx.volume).toBe('off');
    expect(before.every(({ stopped }) => stopped <= FADE_S + 0.03)).toBe(true);
    still = false;
    sfx.shape('enter', 'money');
    sfx.call('ready');
    expect(context.sources()).toEqual(before);
    context.currentTime = 1;
    sfx.cycle();
    expect(context.sources()).toHaveLength(6);
    expect(db(shapesBus().gain.steps.at(-1)!.to)).toBeCloseTo(LEVELS.low.shape);
  });

  it('leaves room under full scale at its loudest, with two shape sounds and a call sound at once', () => {
    const { shape, call } = LEVELS.high;
    expect(2 * amplitude(shape) + amplitude(call)).toBeLessThan(0.8);
    for (const { shape, call } of Object.values(LEVELS)) expect(call).toBeGreaterThan(shape);
  });
});

describe('a context that does not start at once', () => {
  const start = (wake: FakeContext['wake']) => {
    context = new FakeContext();
    context.wake = wake;
    sfx = make();
    sfx.allow();
  };

  it('has nothing put on it until it runs, and then the sound is heard', async () => {
    start('soon');
    sfx.shape('enter', 'money');
    expect(context.sources()).toEqual([]);
    await vi.advanceTimersByTimeAsync(60);
    expect(context.sources()).toHaveLength(3);
    await vi.advanceTimersByTimeAsync(WAKE_MS);
    expect(notes).toEqual([]);
  });

  it('is started again if a sound comes as it is going to rest', async () => {
    sfx.shape('enter', 'money');
    // Told to rest, and not there yet.
    context.suspend = async () => {};
    const resume = vi.spyOn(context, 'resume');
    await vi.advanceTimersByTimeAsync(3000);
    sfx.shape('enter', 'money');
    expect(resume).toHaveBeenCalled();
  });

  it('says so when it is blocked, drops what it missed, and clears that at the next click that counts', async () => {
    start('never');
    for (let i = 0; i < 5; i++) sfx.shape('enter', 'money');
    await vi.advanceTimersByTimeAsync(WAKE_MS + 10);
    expect(notes).toEqual([true]);
    context.wake = 'soon';
    sfx.allow();
    await vi.advanceTimersByTimeAsync(60);
    expect(notes).toEqual([true, false]);
    expect(context.sources()).toEqual([]);
    sfx.shape('enter', 'money');
    expect(context.sources()).toHaveLength(3);
  });

  it('says nothing of being blocked once sounds are off, even if they were waiting to start', async () => {
    start('never');
    sfx.shape('enter', 'money');
    await vi.advanceTimersByTimeAsync(WAKE_MS / 2);
    while (sfx.volume !== 'off') sfx.cycle();
    await vi.advanceTimersByTimeAsync(WAKE_MS * 3);
    expect(notes).toEqual([]);
  });

  it('is passed over for our own when it is the call’s', () => {
    sfx.share(new FakeContext() as unknown as AudioContext);
    sfx.call('ready');
    expect(context.sources()).toHaveLength(2);
  });
});
