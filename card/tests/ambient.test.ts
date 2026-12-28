/** The faint field of drifting points: how it moves, where it stays, and how little it shows. */
import { describe, expect, it } from 'vitest';
import {
  BREATH_SHARE,
  createAmbient,
  createCountPicker,
  createCurrents,
  FAR,
  FEWEST_POINTS,
  LARGEST,
  MOST_POINTS,
  NEAR,
  PEAK,
  pickCount,
  PULL,
  SPEAKING_BOOST,
  TOP_SPEED,
} from '../src/ambient';
import { MAX_STEP_S } from '../src/constellation';
import { generatePoints } from '../src/core';
import { fitFor } from '../src/stage';

const CALM = { speaking: false, forming: false };
const BUSY = { speaking: true, forming: true };
const { box, edge } = fitFor(1600, 900);
const width = box.right - box.left;
const height = box.top - box.bottom;

/** The field with every point showing. */
function fullField() {
  const field = createAmbient(box, edge);
  field.setCount(MOST_POINTS);
  for (let n = 0; n < 200; n++) field.step(0.05, CALM);
  return field;
}

/** The furthest any point went between two sets of positions, not counting trips round the edge, which are unseen. */
function furthest(before: Float32Array, after: Float32Array): number {
  let most = 0;
  for (let i = 0; i < before.length; i += 3) {
    const moved = Math.hypot(after[i]! - before[i]!, after[i + 1]! - before[i + 1]!);
    if (moved < 1) most = Math.max(most, moved);
  }
  return most;
}

describe('the currents', () => {
  const currents = createCurrents(width, height);
  const at = (t: number, x: number, y: number, z = -1) => {
    const out = new Float64Array(2);
    currents.at(t);
    currents.flow(x, y, z, out);
    return out;
  };

  it('are finite and never faster than the top speed, for hours', () => {
    let fastest = 0;
    for (let t = 0; t < 20000; t += 37)
      for (let x = -3; x <= 3; x += 0.75)
        for (let y = -3; y <= 3; y += 0.75) fastest = Math.max(fastest, Math.hypot(...at(t, x, y)));
    expect(fastest).toBeLessThanOrEqual(TOP_SPEED);
    expect(fastest).toBeGreaterThan(TOP_SPEED * 0.5);
  });

  it('change smoothly from place to place and moment to moment', () => {
    for (let t = 0; t < 5000; t += 61)
      for (let x = -2; x <= 2; x += 0.5) {
        const [vx, vy] = at(t, x, 0.3);
        const [ax, ay] = at(t, x + 0.01, 0.3);
        const [bx, by] = at(t + 0.05, x, 0.3);
        expect(Math.hypot(ax! - vx!, ay! - vy!)).toBeLessThan(TOP_SPEED * 0.02);
        expect(Math.hypot(bx! - vx!, by! - vy!)).toBeLessThan(TOP_SPEED * 0.02);
      }
  });

  it('run straight on from one side to the other', () => {
    for (let t = 0; t < 600; t += 45)
      for (let y = box.bottom; y < box.top; y += 0.3) {
        const [ax, ay] = at(t, box.left, y);
        const [bx, by] = at(t, box.right, y);
        expect(ax).toBeCloseTo(bx!, 8);
        expect(ay).toBeCloseTo(by!, 8);
      }
  });

  it('wander: after a minute about half of the streams go another way', () => {
    let turned = 0;
    let looked = 0;
    // All over the field, as a single place can happen to lie where the waves hardly change.
    for (let x = box.left; x < box.right; x += width / 6)
      for (let y = box.bottom; y < box.top; y += height / 6)
        for (let t = 0; t < 1200; t += 60) {
          const [ax, ay] = at(t, x, y);
          const [bx, by] = at(t + 60, x, y);
          if (Math.hypot(ax! - bx!, ay! - by!) > TOP_SPEED * 0.25) turned++;
          looked++;
        }
    expect(turned / looked).toBeGreaterThan(0.45);
  });
});

describe('the field', () => {
  it('starts spread over the whole canvas, most of it behind', () => {
    const { positions, lights } = fullField();
    const quarters = [0, 0, 0, 0];
    let front = 0;
    for (let i = 0; i < MOST_POINTS; i++) {
      const [x, y, z] = positions.subarray(i * 3, i * 3 + 3);
      quarters[(x! > (box.left + box.right) / 2 ? 1 : 0) + (y! > (box.top + box.bottom) / 2 ? 2 : 0)]!++;
      expect(z).toBeGreaterThanOrEqual(FAR);
      expect(z).toBeLessThanOrEqual(NEAR);
      if (z! > 0) {
        front++;
        if (Math.hypot(x!, y!) < 1.25) expect(lights[i]).toBe(0);
      }
    }
    for (const n of quarters) expect(n).toBeGreaterThan(MOST_POINTS / 5);
    expect(front).toBeGreaterThan(20);
    expect(front).toBeLessThan(MOST_POINTS / 10);
  });

  it('never jumps, whatever the frames are like, and carries on after a stall', () => {
    const field = fullField();
    // The drawing in is at its fastest a little after it starts, at the rate over e, and moves with the currents.
    const limit = TOP_SPEED * (1 + SPEAKING_BOOST) * (1 + 3 * PULL) + (PULL * 2.5) / Math.E;
    const gaps = [0.004, 0.016, 0.033, 0.1, 0.007, 60, 0.016, 3600, 0.016, -1, NaN, 0];
    for (let n = 0; n < 600; n++) {
      const gap = gaps[n % gaps.length]!;
      const before = field.positions.slice();
      const lit = field.lights.slice();
      field.step(gap, n % 200 < 100 ? BUSY : CALM);
      const moved = furthest(before, field.positions);
      expect(moved).toBeLessThanOrEqual(limit * Math.min(Math.max(gap || 0, 0), MAX_STEP_S) + 1e-6);
      const change = lit.reduce((most, light, i) => Math.max(most, Math.abs(field.lights[i]! - light)), 0);
      expect(change).toBeLessThan(PEAK * 0.12);
    }
  });

  it('is slow: a point takes many seconds to cross the canvas', () => {
    expect(width / (TOP_SPEED * (1 + SPEAKING_BOOST))).toBeGreaterThan(15);
    expect(SPEAKING_BOOST).toBeLessThanOrEqual(0.3);
  });

  it('comes in at the far side unseen, and stays inside', () => {
    const field = fullField();
    let trips = 0;
    for (let n = 0; n < 1500; n++) {
      const before = field.positions.slice();
      field.step(0.05, CALM);
      for (let i = 0; i < MOST_POINTS; i++) {
        const x = field.positions[i * 3];
        const y = field.positions[i * 3 + 1];
        if (!(x! >= box.left - 1e-5 && x! <= box.right + 1e-5 && y! >= box.bottom - 1e-5 && y! <= box.top + 1e-5))
          throw new Error(`Point ${i} is outside at ${x}, ${y}`);
        if (Math.abs(x! - before[i * 3]!) > 1 || Math.abs(y! - before[i * 3 + 1]!) > 1) {
          trips++;
          expect(field.lights[i]).toBeLessThan(PEAK * 0.03);
        }
      }
    }
    expect(trips).toBeGreaterThan(50);
  });

  it('stays evenly spread through ten minutes of shapes', () => {
    const field = fullField();
    for (let n = 0; n < 20 * 60 * 10; n++) field.step(0.05, { speaking: true, forming: n % 120 < 22 });
    const cells = new Array<number>(16).fill(0);
    for (let i = 0; i < MOST_POINTS; i++) {
      const cx = Math.min(3, Math.floor(((field.positions[i * 3]! - box.left) / width) * 4));
      const cy = Math.min(3, Math.floor(((field.positions[i * 3 + 1]! - box.bottom) / height) * 4));
      cells[cx + cy * 4]!++;
    }
    const even = MOST_POINTS / 16;
    expect(Math.min(...cells)).toBeGreaterThan(even * 0.5);
    expect(Math.max(...cells)).toBeLessThan(even * 1.7);
  }, 60000);

  it('moves deep points less than near ones', () => {
    const field = fullField();
    const before = field.positions.slice();
    for (let n = 0; n < 20; n++) field.step(0.05, CALM);
    const sums = { deep: [0, 0], near: [0, 0] };
    for (let i = 0; i < MOST_POINTS; i++) {
      const a = i * 3;
      const d = Math.hypot(field.positions[a]! - before[a]!, field.positions[a + 1]! - before[a + 1]!);
      if (d > 1) continue;
      const sum = before[a + 2]! < -1.5 ? sums.deep : before[a + 2]! > -0.6 ? sums.near : null;
      if (sum) (sum[0]! += d), sum[1]!++;
    }
    expect(sums.deep[0]! / sums.deep[1]!).toBeLessThan((0.75 * sums.near[0]!) / sums.near[1]!);
  });

  it('is drawn towards a forming shape, a little, and lets go afterwards', () => {
    const calm = createAmbient(box, edge);
    const drawn = createAmbient(box, edge);
    const gap = () => {
      let sum = 0;
      let n = 0;
      for (let i = 0; i < MOST_POINTS; i++) {
        const r = (p: Float32Array) => Math.hypot(p[i * 3]!, p[i * 3 + 1]!);
        if (r(calm.positions) < 0.9 || r(calm.positions) > 1.5) continue;
        sum += r(calm.positions) - r(drawn.positions);
        n++;
      }
      return sum / n;
    };
    for (let n = 0; n < 66; n++) (calm.step(1 / 60, CALM), drawn.step(1 / 60, { speaking: false, forming: true }));
    expect(gap()).toBeGreaterThan(0.01);
    expect(gap()).toBeLessThan(0.1);
    for (let n = 0; n < 480; n++) (calm.step(1 / 60, CALM), drawn.step(1 / 60, CALM));
    const settled = gap();
    for (let n = 0; n < 60; n++) (calm.step(1 / 60, CALM), drawn.step(1 / 60, CALM));
    expect(Math.abs(gap() - settled)).toBeLessThan(0.01);
  });

  it('is always fainter and smaller than the constellation', () => {
    const field = fullField();
    for (let n = 0; n < 2000; n++) {
      field.step(0.05, BUSY);
      if (n % 50 === 0) for (const light of field.lights) if (light > PEAK) throw new Error(`Light ${light}`);
    }
    // From the shader in core.ts: a sprite's middle is a halo, a dot fainter with depth, and a centre, and it twinkles.
    const shown = (depth: number, twinkle: number) => (0.1 + 0.85 * Math.min(1, depth) + 0.45) * twinkle;
    const dimmest = shown(2.6 / 3.6, 0.3);
    expect(PEAK).toBeLessThan(dimmest);
    expect(PEAK).toBeLessThanOrEqual(0.25 * shown(1, 0.65));
    // At the bottom of a breath while connecting, the sphere keeps 0.45 of its light.
    expect(PEAK * (1 - BREATH_SHARE * 0.55)).toBeLessThan(dimmest * 0.45);
    expect(LARGEST).toBeLessThan(Math.min(...generatePoints(1100).sizes));
    for (const size of field.sizes) expect(size).toBeLessThanOrEqual(LARGEST + 1e-6);
  });

  it('fills the canvas at every size, and shows nothing where there is no room', () => {
    for (const [w, h] of [[300, 300], [480, 320], [900, 900], [1920, 1080]] as const) {
      const at = fitFor(w, h);
      const field = fullField();
      field.resize(at.box, at.edge);
      let least = Infinity;
      let most = -Infinity;
      for (let i = 0; i < MOST_POINTS; i++) {
        if (field.lights[i]! < PEAK * 0.1) continue;
        const px = w / 2 + field.positions[i * 3]! * at.radius;
        least = Math.min(least, px);
        most = Math.max(most, px);
      }
      expect(least).toBeGreaterThan(0);
      expect(least).toBeLessThan(40);
      expect(most).toBeLessThan(w);
      expect(most).toBeGreaterThan(w - 40);
    }
    const small = fitFor(40, 40);
    const field = fullField();
    field.resize(small.box, small.edge);
    expect(Math.max(...field.lights)).toBe(0);
    field.resize(box, edge);
    expect(Math.max(...field.lights)).toBeGreaterThan(PEAK * 0.5);
  });
});

describe('how many points', () => {
  it('is all of them where they make no difference, however slow the display, and fewer where they do', () => {
    expect(pickCount(16.7, 16.7)).toBe(MOST_POINTS);
    expect(pickCount(6.9, 7.2)).toBe(MOST_POINTS);
    expect(pickCount(31.2, 31.3)).toBe(MOST_POINTS);
    expect(pickCount(20, 26)).toBeGreaterThan(FEWEST_POINTS);
    expect(pickCount(20, 26)).toBeLessThan(MOST_POINTS);
    expect(pickCount(16.7, 33.4)).toBe(FEWEST_POINTS);
    expect(pickCount(0, 0)).toBe(FEWEST_POINTS);
  });

  it('is settled once, from the usual frame and not the odd slow one', () => {
    const run = (all: number) => {
      const pick = createCountPicker(5, 20);
      const said: number[] = [];
      for (let n = 0; n < 400; n++) {
        const usual = said.length ? all : 16.7;
        const count = pick(n < 5 ? 90 : n % 7 === 0 ? 5000 : n % 5 === 0 ? 60 : usual);
        if (count !== null) said.push(count);
      }
      return said;
    };
    expect(run(16.7)).toEqual([MOST_POINTS, MOST_POINTS]);
    expect(run(30)).toEqual([MOST_POINTS, FEWEST_POINTS]);
  });

  it('starts at the fewest, and changes by fading, not at once', () => {
    expect(createAmbient(box, edge).drawn).toBe(FEWEST_POINTS);
    const field = fullField();
    expect(field.drawn).toBe(MOST_POINTS);
    field.setCount(FEWEST_POINTS);
    for (let n = 0; n < 900; n++) {
      const lit = field.lights.slice();
      field.step(1 / 60, CALM);
      // The last few overlap, so each takes several frames to go.
      expect(Math.max(0, ...field.lights.subarray(field.drawn))).toBe(0);
      expect(lit.reduce((most, light, i) => Math.max(most, light - field.lights[i]!), 0)).toBeLessThan(PEAK * 0.8);
    }
    expect(field.drawn).toBeLessThanOrEqual(FEWEST_POINTS + 1);
  });
});
