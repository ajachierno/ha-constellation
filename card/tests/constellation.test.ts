import { describe, expect, it } from 'vitest';
import { AWAY_S, createConstellation, MAX_STEP_S, STAGGER, TILT, UNSEEN } from '../src/constellation';
import { generatePoints } from '../src/core';
import { ENTER_S } from '../src/cues';
import { EXIT_S, MORPH_S } from '../src/sequence';
import { SHAPES } from '../src/shapes/index';
import { sample, seeded, type Motion } from '../src/shapes/shape';

const FRAME = 0.016;
const SPIN = 0.11;
const IDS = SHAPES.map((s) => s.id);
const SCENES = SHAPES.filter((s) => s.scene).map((s) => s.id);
const named = (id: string) => SHAPES.find((s) => s.id === id)!;
const homesOf = (count: number) => generatePoints(count, seeded(3)).positions;

type Cloud = ReturnType<typeof createConstellation>;

/** The points as the viewer sees them: turned, then leaned, as core.ts sets the group's rotation. */
function seen(cloud: Cloud): Float32Array {
  const { positions, yaw, tilt } = cloud;
  const view = new Float32Array(positions.length);
  const [cy, sy, cx, sx] = [Math.cos(yaw), Math.sin(yaw), Math.cos(tilt), Math.sin(tilt)];
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i]! * cy + positions[i + 2]! * sy;
    const z = positions[i + 2]! * cy - positions[i]! * sy;
    const y = positions[i + 1]!;
    view[i] = x;
    view[i + 1] = y * cx - z * sx;
    view[i + 2] = y * sx + z * cx;
  }
  return view;
}

/** The longest any one point moved. */
function furthest(a: Float32Array, b: Float32Array): number {
  let most = 0;
  for (let i = 0; i < a.length; i += 3) {
    most = Math.max(most, (a[i]! - b[i]!) ** 2 + (a[i + 1]! - b[i + 1]!) ** 2 + (a[i + 2]! - b[i + 2]!) ** 2);
  }
  return Math.sqrt(most);
}

/** The steepest the easing gets, in ways per share of a transition. */
const STEEPEST = 1.875;
/** The most a point may move in one frame: the width of the sphere in the shortest transition, at the steepest. */
const TRAVEL = (2 * STEEPEST * FRAME) / (MORPH_S * (1 - STAGGER));
/** The most the whole cloud may turn in one frame, in radians: half way round during an entry. */
const TURN = (Math.PI * STEEPEST * FRAME) / ENTER_S;
/**
 * The most a point's step may differ from its last one. This is the tight one: a
 * jump of any size shows up here in full, on top of whatever the point was doing.
 * It allows for reaching the fastest travel in 75 ms.
 */
const JOLT = (TRAVEL * FRAME) / 0.075;

function run(cloud: Cloud, seconds: number, each: (view: Float32Array) => void = () => {}, dt = FRAME): void {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    cloud.step(dt, SPIN);
    each(seen(cloud));
  }
}

describe('the constellation', () => {
  it('sits on the sphere and turns until something is asked for', () => {
    const homes = homesOf(200);
    const cloud = createConstellation(homes, SHAPES);
    run(cloud, 2);
    expect(cloud.positions).toEqual(homes);
    expect(cloud.resting).toBe(true);
    expect(cloud.tilt).toBe(TILT);
    expect(cloud.links).toBe(1);
    // Up to speed within the first moments, then steady.
    const yaw = cloud.yaw;
    run(cloud, 1.6);
    expect(cloud.yaw - yaw).toBeCloseTo(1.6 * SPIN, 3);
  });

  it.each(IDS)('forms %s facing the viewer, and puts every point back afterwards', (id) => {
    const homes = homesOf(200);
    const cloud = createConstellation(homes, SHAPES);
    run(cloud, 20);
    cloud.cue(id, true);
    run(cloud, ENTER_S + 0.05);
    expect(cloud.phase).toBe('holding');
    expect(Math.cos(cloud.yaw)).toBeCloseTo(1, 6);
    expect(cloud.tilt).toBeCloseTo(0, 6);
    expect(furthest(cloud.positions, homes)).toBeGreaterThan(0.3);
    cloud.end();
    run(cloud, EXIT_S + 0.05);
    expect(cloud.phase).toBe('sphere');
    expect(cloud.resting).toBe(true);
    expect(cloud.positions).toEqual(homes);
    expect(cloud.tilt).toBeCloseTo(TILT, 6);
  });

  it('uses each place in a shape once', () => {
    const count = 200;
    const cloud = createConstellation(homesOf(count), [{ ...named('star'), motion: { kind: 'pulse', seconds: 1, amount: 0 } }]);
    cloud.cue('star', true);
    run(cloud, ENTER_S + 0.05);
    const key = (x: number, y: number) => `${x.toFixed(4)} ${y.toFixed(4)}`;
    const { positions } = sample(named('star'), count);
    const wanted = Array.from({ length: count }, (_, i) => key((positions[i * 3]! - 0.5) * 1.7, (positions[i * 3 + 1]! - 0.5) * 1.7));
    const got = Array.from({ length: count }, (_, i) => key(cloud.positions[i * 3]!, cloud.positions[i * 3 + 1]!));
    expect(got.sort()).toEqual(wanted.sort());
  });

  it('sets points off in a wave, not all together', () => {
    const cloud = createConstellation(homesOf(400), SHAPES);
    const start = Float32Array.from(cloud.positions);
    cloud.cue('house', true);
    run(cloud, 0.25);
    let moved = 0;
    for (let i = 0; i < start.length; i += 3) {
      if (Math.hypot(cloud.positions[i]! - start[i]!, cloud.positions[i + 1]! - start[i + 1]!) > 0.002) moved += 1;
    }
    expect(moved / 400).toBeGreaterThan(0.2);
    expect(moved / 400).toBeLessThan(0.95);
  });

  it('goes from shape to shape without passing through the sphere', () => {
    const homes = homesOf(400);
    const cloud = createConstellation(homes, SHAPES);
    cloud.cue('house', true);
    run(cloud, 3);
    const mean = () => {
      let sum = 0;
      for (let i = 0; i < homes.length; i += 3) {
        sum += Math.hypot(cloud.positions[i]! - homes[i]!, cloud.positions[i + 1]! - homes[i + 1]!, cloud.positions[i + 2]! - homes[i + 2]!);
      }
      return sum / 400;
    };
    const held = mean();
    cloud.cue('envelope', true);
    let least = Infinity;
    run(cloud, MORPH_S, () => (least = Math.min(least, mean())));
    expect(cloud.shape).toBe('envelope');
    expect(least).toBeGreaterThan(held * 0.6);
  });

  it('turns to the front the short way, with no jump, from any angle', () => {
    for (let wait = 0; wait < 60; wait += 5) {
      const cloud = createConstellation(homesOf(10), SHAPES);
      run(cloud, wait);
      const from = cloud.yaw;
      let last = from;
      let speed = SPIN;
      cloud.cue('star', true);
      const follow = (seconds: number) =>
        run(cloud, seconds, () => {
          const now = (cloud.yaw - last) / FRAME;
          expect(Math.abs(cloud.yaw - last)).toBeLessThan(TURN * 1.05);
          expect(Math.abs(now - speed)).toBeLessThan(0.35);
          last = cloud.yaw;
          speed = now;
        });
      if (wait === 0) speed = 0;
      follow(ENTER_S + 1);
      expect(Math.abs(cloud.yaw - from)).toBeLessThanOrEqual(Math.PI + 0.1);
      cloud.end();
      follow(EXIT_S + 2);
      // And on at the speed it had before.
      expect(speed).toBeCloseTo(SPIN, 3);
    }
  });

  describe('never makes a point jump or a light flash, however things fall', () => {
    const frames = {
      'at a steady 16 ms': () => FRAME,
      'at 8 to 50 ms, never the same twice': (random: () => number) => 0.008 + random() * 0.042,
      'with stalls of 2 and 60 seconds': (random: () => number) => {
        const pick = random();
        return pick < 0.002 ? 2 : pick < 0.004 ? 60 : 0.008 + random() * 0.042;
      },
    };
    it.each(Object.entries(frames))('%s', (_name, frame) => {
      // Each as a share of what is allowed for that length of frame.
      const worst = { step: 0, jolt: 0, reach: 0, flown: 0, links: 0, light: 0 };
      let endedMidMorph = 0;
      let formed = 0;
      for (let seed = 1; seed <= 20; seed++) {
        const random = seeded(seed);
        const cloud = createConstellation(homesOf(60), SHAPES);
        run(cloud, random() * 30);
        let before = seen(cloud);
        let speed = new Float32Array(before.length);
        let { links, light } = cloud;
        let last = FRAME;
        let recent: string[] = [];
        run(cloud, FRAME, (view) => {
          speed = view.map((v, i) => (v - before[i]!) / FRAME);
          before = view;
        });
        const go = (seconds: number): void => {
          for (let t = 0; t < seconds; ) {
            const dt = frame(random);
            cloud.step(dt, SPIN);
            const s = Math.min(dt, MAX_STEP_S);
            t += s;
            const view = seen(cloud);
            const now = view.map((v, i) => (v - before[i]!) / s);
            worst.step = Math.max(worst.step, furthest(view, before) / (((TRAVEL + TURN) * s) / FRAME));
            // The two frames' speeds are averages, as far apart as their middles.
            const apart = (s + last) / 2;
            worst.jolt = Math.max(worst.jolt, furthest(now, speed) / ((JOLT / FRAME) * (apart / FRAME)));
            // A scene that flies off goes further, and its points come back from there.
            if (cloud.shape && cloud.shape !== recent[0]) {
              // Cues can follow each other faster than points come back, so the last three count.
              recent = [cloud.shape, ...recent].slice(0, 3);
              formed += 1;
            }
            const flies = recent.some((id) => named(id).scene);
            const reach = furthest(view, new Float32Array(view.length));
            if (flies) worst.flown = Math.max(worst.flown, reach);
            else worst.reach = Math.max(worst.reach, reach);
            worst.links = Math.max(worst.links, Math.abs(cloud.links - links) / (1 - Math.exp(-10 * s)));
            worst.light = Math.max(worst.light, Math.abs(cloud.light - light) / (1 - Math.exp(-6 * s)));
            expect(cloud.light).toBeLessThanOrEqual(1);
            before = view;
            speed = now;
            last = s;
            ({ links, light } = cloud);
          }
        };
        for (let i = 0; i < 25; i++) {
          const pick = random();
          if (pick < 0.75) {
            // About one cue in ten is a scene, as when there were eighty shapes, so that some fly off however many shapes there are.
            const from = random() < 0.08 ? SCENES : IDS;
            cloud.cue(from[Math.floor(random() * from.length)]!, true);
          }
          else if (pick < 0.9) {
            if (cloud.phase === 'morphing') endedMidMorph += 1;
            cloud.end();
          } else cloud.setSpeaking(random() < 0.5);
          // Mostly inside a transition, sometimes well after one.
          go(random() < 0.7 ? random() * 1.2 : random() * 7);
        }
        // For certain: a call that ends in the middle of a morph. Long enough after the rest for no shape to be held back.
        cloud.end();
        go(22);
        cloud.cue('star', true);
        go(3);
        cloud.cue('clock', true);
        go(0.45);
        if (cloud.phase === 'morphing') endedMidMorph += 1;
        cloud.end();
        go(2);
        expect(cloud.phase).toBe('sphere');
      }
      expect(formed).toBeGreaterThan(100);
      expect(endedMidMorph).toBeGreaterThan(10);
      expect(worst.step).toBeLessThan(1);
      expect(worst.jolt).toBeLessThan(1);
      expect(worst.links).toBeLessThanOrEqual(1.001);
      expect(worst.light).toBeLessThanOrEqual(1.001);
      expect(worst.reach).toBeLessThan(1.5);
      // Some did fly off, and none out of all bounds.
      expect(worst.flown).toBeGreaterThan(1.5);
      expect(worst.flown).toBeLessThan(2.7);
    }, 60_000);
  });

  it('lets the motion of a shape wind down as it leaves, and does not stop it dead', () => {
    // A shape whose motion is easy to read: a steady turn, seen as the angle its points have gone round.
    const turn: Motion = { kind: 'hands', pivot: [0.5, 0.5], turns: { '': 4 } };
    const spinner = { ...named('star'), id: 'spinner' };
    for (const [next, seconds] of [[null, EXIT_S], ['house', MORPH_S]] as const) {
      const leave = (motion: Motion) => {
        const cloud = createConstellation(homesOf(200), [{ ...spinner, motion }, named('house')]);
        cloud.cue('spinner', true);
        // Held for a whole number of turns, so both clouds leave from the same place.
        run(cloud, 1.1 / 2 + 4 - FRAME / 2);
        if (next) cloud.cue(next, true);
        else cloud.end();
        return cloud;
      };
      const turning = leave(turn);
      const still = leave({ kind: 'pulse', seconds: 1, amount: 0 });
      // What the motion adds, frame by frame, until the points are home.
      const added: number[] = [furthest(turning.positions, still.positions)];
      run(turning, seconds, () => {
        still.step(FRAME, SPIN);
        added.push(furthest(turning.positions, still.positions));
      });
      const at = (share: number) => added[Math.round((share * seconds) / FRAME)]!;
      // Leftover speed alone dies away in 0.12 s, which would take the outermost points this far.
      const coasted = ((2 * Math.PI) / 4) * 0.45 * 0.12;
      expect(at(0.3)).toBeGreaterThan(coasted * 1.5);
      expect(added.at(-1)).toBeLessThan(0.02);
    }
  });

  it('fades the lines, the light and the lean, and never cuts them', () => {
    const cloud = createConstellation(homesOf(50), SHAPES);
    let { links, light, tilt, pairs } = cloud;
    let faintest = 1;
    const look = () => {
      // Which points are joined changes only while no line can be seen.
      if (cloud.pairs !== pairs) expect(links).toBeLessThan(UNSEEN);
      faintest = Math.min(faintest, cloud.links);
      expect(Math.abs(cloud.links - links)).toBeLessThan(0.15);
      expect(Math.abs(cloud.light - light)).toBeLessThan(0.07);
      expect(Math.abs(cloud.tilt - tilt)).toBeLessThan(0.02);
      ({ links, light, tilt, pairs } = cloud);
    };
    expect(pairs).toBeNull();
    cloud.cue('warning', true);
    run(cloud, 1, look);
    expect(faintest).toBeLessThan(UNSEEN);
    expect(pairs).not.toBeNull();
    const first = pairs;
    let dimmest = 1;
    run(cloud, 2, () => {
      look();
      dimmest = Math.min(dimmest, cloud.light);
    });
    expect(dimmest).toBeLessThan(0.6);
    expect(links).toBeGreaterThan(0.7);
    faintest = 1;
    cloud.cue('play', true);
    run(cloud, 2, look);
    expect(faintest).toBeLessThan(UNSEEN);
    expect(pairs).not.toBe(first);
    cloud.end();
    run(cloud, 4, look);
    expect(pairs).toBeNull();
    expect(cloud.links).toBeGreaterThan(0.99);
    expect(cloud.light).toBeGreaterThan(0.99);
  });

  it('lights the parts of a shape in turn, gradually, and leaves the sphere evenly lit', () => {
    const cloud = createConstellation(homesOf(300), SHAPES);
    let before = Float32Array.from(cloud.glows);
    let quickest = 0;
    const look = () => {
      cloud.glows.forEach((v, i) => (quickest = Math.max(quickest, Math.abs(v - before[i]!))));
      before = Float32Array.from(cloud.glows);
    };
    cloud.cue('wifi', true);
    run(cloud, 2.5, look);
    expect(Math.min(...cloud.glows)).toBeLessThan(0.5);
    expect(Math.max(...cloud.glows)).toBeGreaterThan(0.8);
    cloud.cue('siren', true);
    run(cloud, 2.5, look);
    cloud.end();
    run(cloud, 4, look);
    expect(quickest).toBeLessThan(0.16);
    expect(cloud.glows.every((v) => v === 1)).toBe(true);
  });

  it("gives a shape's own colour only while it is showing", () => {
    const cloud = createConstellation(homesOf(20), SHAPES);
    expect(cloud.tint).toBeNull();
    cloud.cue('warning', true);
    run(cloud, 1);
    expect(cloud.tint).toEqual([255, 170, 60]);
    cloud.end();
    run(cloud, 0.1);
    expect(cloud.tint).toBeNull();
  });

  it('ignores a name it does not know', () => {
    const homes = homesOf(50);
    const cloud = createConstellation(homes, SHAPES);
    cloud.cue('nothing', true);
    run(cloud, 2);
    expect(cloud.positions).toEqual(homes);
    expect(cloud.shape).toBeNull();
  });

  it('takes a long frame as a short one, so nothing leaps after a stall', () => {
    const stalled = createConstellation(homesOf(50), SHAPES);
    const steady = createConstellation(homesOf(50), SHAPES);
    for (const cloud of [stalled, steady]) {
      cloud.cue('clock', true);
      run(cloud, 0.4);
    }
    stalled.step(AWAY_S * 0.9, SPIN);
    steady.step(MAX_STEP_S, SPIN);
    expect(stalled.positions).toEqual(steady.positions);
  });

  it('sends a shape home after a gap long enough to be a hidden page', () => {
    const cloud = createConstellation(homesOf(50), SHAPES);
    cloud.cue('clock', true);
    cloud.cue('house', true);
    run(cloud, 2);
    cloud.step(60, SPIN);
    expect(cloud.phase).toBe('exiting');
    run(cloud, EXIT_S + 0.1);
    expect(cloud.resting).toBe(true);
    // The lines are still coming back.
    expect(cloud.links).toBeLessThan(0.99);
    run(cloud, 2);
    expect(cloud.links).toBeGreaterThan(0.99);
  });

  it('keeps the same array, so nothing is made for each frame', () => {
    const cloud = createConstellation(homesOf(50), SHAPES);
    const { positions } = cloud;
    cloud.cue('clock', true);
    run(cloud, 2);
    expect(cloud.positions).toBe(positions);
  });
});

describe('without motion', () => {
  it('puts a shape in place at once, just as it is drawn, and the sphere the same way', () => {
    const count = 200;
    const homes = homesOf(count);
    const cloud = createConstellation(homes, SHAPES);
    cloud.place('fireworks');
    const { positions } = sample(named('fireworks'), count);
    const key = (x: number, y: number) => `${x.toFixed(4)} ${y.toFixed(4)}`;
    const wanted = Array.from({ length: count }, (_, i) => key((positions[i * 3]! - 0.5) * 1.7, (positions[i * 3 + 1]! - 0.5) * 1.7));
    const got = Array.from({ length: count }, (_, i) => key(cloud.positions[i * 3]!, cloud.positions[i * 3 + 1]!));
    expect(got.sort()).toEqual(wanted.sort());
    expect([cloud.yaw, cloud.tilt, cloud.light]).toEqual([0, 0, 1]);
    // Its parts are dark as its story begins, but here there is no story.
    expect(cloud.glows.every((v) => v === 1)).toBe(true);
    expect(cloud.pairs).not.toBeNull();

    cloud.place('lightning');
    expect(cloud.tint).toEqual([255, 170, 60]);
    cloud.place('nothing');
    expect(cloud.tint).toEqual([255, 170, 60]);
    cloud.place(null);
    expect(cloud.positions).toEqual(homes);
    expect([cloud.tint, cloud.pairs, cloud.links, cloud.tilt]).toEqual([null, null, 1, TILT]);
  });
});
