/** How the sphere shows a voice and a thought, on a pretend clock. */
import { beforeEach, describe, expect, it } from 'vitest';
import { BEAT_S, createActivity, MIC_FULL, MIC_RIPPLE, pulse, ripple, VOICE_FULL, VOICE_RIPPLE, type Now } from '../src/activity';
import { generatePoints } from '../src/core';
import { seeded } from '../src/shapes/shape';

const FRAME = 0.016;

let now: Now;
let activity: ReturnType<typeof createActivity>;
beforeEach(() => {
  now = { voice: 0, mic: 0, thinking: false, free: true };
  activity = createActivity();
});
function go(seconds: number, each: () => void = () => {}): void {
  for (let t = 0; t < seconds - 1e-9; t += FRAME) {
    activity.step(FRAME, now);
    each();
  }
}
/** The largest change in a figure from one frame to the next. */
function steps(read: () => number) {
  let before = read();
  let most = 0;
  return { each: () => ((most = Math.max(most, Math.abs(read() - before))), (before = read())), most: () => most };
}

describe('the ripple', () => {
  const { positions } = generatePoints(400, seeded(3));
  const all = (voice: number, mic: number, phase: number) =>
    Array.from({ length: 400 }, (_, i) => ripple(positions[i * 3]!, positions[i * 3 + 1]!, positions[i * 3 + 2]!, voice, mic, phase));

  it('moves no point by more than 6% for the voice, in and out, and only draws in for the user', () => {
    for (let phase = 0; phase < 2 * Math.PI; phase += 0.1) {
      const voice = all(VOICE_RIPPLE, 0, phase);
      expect(Math.max(...voice.map(Math.abs))).toBeLessThanOrEqual(VOICE_RIPPLE);
      expect(Math.max(...voice)).toBeGreaterThan(0.02);
      expect(Math.min(...voice)).toBeLessThan(-0.02);
      const mic = all(0, MIC_RIPPLE, phase);
      expect(Math.max(...mic)).toBeLessThanOrEqual(0);
      expect(Math.min(...mic)).toBeGreaterThanOrEqual(-MIC_RIPPLE);
    }
    expect(VOICE_RIPPLE).toBeLessThanOrEqual(0.06);
    expect(MIC_RIPPLE).toBeLessThan(VOICE_RIPPLE);
    expect(Math.abs(ripple(0, 0, 0, 0.06, 0.03, 1))).toBeLessThan(0.1);
  });

  it('travels, and comes round to where it was without a jump', () => {
    const [a, b, c] = [all(0.06, 0.03, 0), all(0.06, 0.03, 0.5), all(0.06, 0.03, 2 * Math.PI)];
    expect(Math.max(...a.map((n, i) => Math.abs(n - b[i]!)))).toBeGreaterThan(0.02);
    a.forEach((n, i) => expect(n).toBeCloseTo(c[i]!, 9));
  });

  it('follows the voice without a jump, however it leaps, and never past its limit', () => {
    const { each, most } = steps(() => activity.voice);
    for (let i = 0; i < 40; i++) {
      now.voice = i % 2 ? 5 : 0;
      go(0.1, each);
      expect(activity.voice).toBeLessThanOrEqual(VOICE_RIPPLE);
    }
    expect(most()).toBeLessThan(VOICE_RIPPLE * 0.13);
    now.voice = VOICE_FULL;
    go(1);
    expect(activity.voice).toBeGreaterThan(VOICE_RIPPLE * 0.95);
    expect(activity.loud).toBeGreaterThan(0.95);
    now.voice = 0;
    go(3);
    expect(activity.voice).toBe(0);
  });

  it("takes the user's voice the same way, and nonsense for silence", () => {
    now.mic = MIC_FULL;
    go(1);
    expect(activity.mic).toBeGreaterThan(MIC_RIPPLE * 0.95);
    now.mic = NaN;
    go(3);
    expect(activity.mic).toBe(0);
  });

  it('is gone soon after a shape begins, and comes back after it has left, with no jump', () => {
    now.voice = VOICE_FULL;
    go(2);
    const { each, most } = steps(() => activity.voice);
    now.free = false;
    go(0.6, each);
    expect(activity.voice).toBeLessThan(0.001);
    now.free = true;
    go(2, each);
    expect(activity.voice).toBeGreaterThan(VOICE_RIPPLE * 0.95);
    expect(most()).toBeLessThan(VOICE_RIPPLE * 0.13);
  });
});

describe('the heartbeat', () => {
  it('is two beats, 50 times a minute', () => {
    now.thinking = true;
    const seen: number[] = [];
    go(6, () => seen.push(activity.beat));
    expect(60 / BEAT_S).toBe(50);
    const tops = (all: number[]) => all.filter((n, i) => n > (all[i - 1] ?? 0) && n >= (all[i + 1] ?? 0) && n > 0.3).length;
    expect(tops(seen)).toBe(10);
    expect(pulse(0)).toBe(0);
    const high = Array.from({ length: 240 }, (_, i) => pulse(i * 0.005));
    expect(Math.max(...high)).toBeCloseTo(1, 2);
    expect(tops(high)).toBe(2);
  });

  it('stops as the reply starts, part of the way through a beat and without a jump', () => {
    now.thinking = true;
    const { each, most } = steps(() => activity.beat);
    go(2.55, each);
    expect(activity.beat).toBeGreaterThan(0.3);
    now.thinking = false;
    go(0.5, each);
    expect(activity.beat).toBeLessThan(0.01);
    go(3, each);
    expect(activity.beat).toBe(0);
    expect(most()).toBeLessThan(0.22);
  });

  it('is not seen under a shape', () => {
    now.thinking = true;
    now.free = false;
    go(1);
    go(3, () => expect(activity.beat).toBeLessThan(0.001));
  });
});
