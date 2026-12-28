/**
 * The faint points that drift about the blank space around and behind the
 * constellation. Only the maths: where each one is and how much it shows.
 *
 * x and y are places on the screen in sphere radii, with the sphere's centre at
 * 0, whatever the depth, so the field fills the same area near and far. z is
 * the depth in sphere radii, and more is nearer.
 */
import { MAX_STEP_S } from './constellation';
import { seeded } from './shapes/shape';

export const MOST_POINTS = 1400;
export const FEWEST_POINTS = 500;

/** The most a point ever shows. The dimmest in the sphere shows 0.35, and 0.157 at the bottom of a breath while connecting. */
export const PEAK = 0.225;
/** How much of its light the field loses at the bottom of a breath, when the sphere loses all of `dim`. */
export const BREATH_SHARE = 0.62;
/** Sizes on the constellation's scale, where the smallest is 0.45. */
export const SMALLEST = 0.37;
export const LARGEST = 0.44;

/** From the viewer to the sphere's centre, in its radii. */
export const DISTANCE = 2.6;
/** Depths, in sphere radii. Those in front are kept clear of the middle. */
export const FAR = -2;
export const NEAR = 0.7;
const IN_FRONT = 0.05;

/** The fastest the currents carry a point, in sphere radii a second. A square canvas is about 3 across. */
export const TOP_SPEED = 0.15;
/** How much faster it all goes while the voice is heard. */
export const SPEAKING_BOOST = 0.25;
/** How much faster again at the voice's loudest. */
export const LOUD_BOOST = 0.15;
/** How far a forming shape draws the nearest points in, in sphere radii. They go back afterwards. */
export const PULL = 0.09;
/** How quickly they are drawn in, and let go. */
const DRAW_RATE = 2.5;
const LET_GO_RATE = 0.9;
/** Share of the full speed that the deepest points move at. */
const DEEP_SPEED = 0.45;

/** The part of the screen the field may use, in the units above. */
export type Box = { left: number; right: number; bottom: number; top: number };

const smooth = (t: number): number => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// Each current is a wave whose sideways slope is the speed, so points neither pile up nor thin out.
// Whole waves fit across the field, so that a stream leaving one side carries straight on at the other.
// across, up: how many. speed: its share of the top speed. swell and run: how fast it comes, goes and slides.
const CURRENTS = [
  { across: 1, up: 0, speed: 0.21, swell: 0.083, start: 1.1, run: 0.05, depth: 0.5 },
  { across: 0, up: 1, speed: 0.21, swell: 0.067, start: 0.3, run: -0.06, depth: -0.6 },
  { across: 1, up: 1, speed: 0.17, swell: 0.109, start: 2.6, run: 0.08, depth: 0.7 },
  { across: 1, up: -1, speed: 0.13, swell: 0.127, start: 4.2, run: -0.09, depth: -0.4 },
  { across: 2, up: 1, speed: 0.08, swell: 0.151, start: 5.3, run: 0.11, depth: 0.9 },
] as const;
/** The whole field also moves one way, and which way that is comes round over minutes. */
const DRIFT = 0.2;

/** The currents at one moment. `at` sets the time, and `flow` then gives the speed at any place. */
export function createCurrents(width: number, height: number) {
  const n = CURRENTS.length;
  const kx = new Float64Array(n);
  const ky = new Float64Array(n);
  const phase = new Float64Array(n);
  const sx = new Float64Array(n);
  const sy = new Float64Array(n);
  let driftX = 0;
  let driftY = 0;
  function fit(w: number, h: number): void {
    for (let i = 0; i < n; i++) {
      kx[i] = (2 * Math.PI * CURRENTS[i]!.across) / w;
      ky[i] = (2 * Math.PI * CURRENTS[i]!.up) / h;
    }
  }
  fit(width, height);
  return {
    /** Fits the waves to a field of another size. */
    fit,
    at(t: number): void {
      for (let i = 0; i < n; i++) {
        const c = CURRENTS[i]!;
        const strength = (TOP_SPEED * c.speed * Math.sin(c.swell * t + c.start)) / Math.hypot(kx[i]!, ky[i]!);
        sx[i] = -ky[i]! * strength;
        sy[i] = kx[i]! * strength;
        phase[i] = c.start * 2 + c.run * t;
      }
      const heading = 0.5 + 0.9 * Math.sin(0.018 * t) + 0.012 * t;
      driftX = TOP_SPEED * DRIFT * Math.cos(heading);
      driftY = TOP_SPEED * DRIFT * Math.sin(heading);
    },
    /** Writes the speed at a place into the first two numbers of `out`. Never above TOP_SPEED. */
    flow(x: number, y: number, z: number, out: Float64Array): void {
      let vx = driftX;
      let vy = driftY;
      for (let i = 0; i < n; i++) {
        const wave = Math.cos(kx[i]! * x + ky[i]! * y + phase[i]! + CURRENTS[i]!.depth * z);
        vx += sx[i]! * wave;
        vy += sy[i]! * wave;
      }
      out[0] = vx;
      out[1] = vy;
    },
  };
}

/**
 * How many points to draw, from how long a frame takes with the fewest and with
 * all. Only the difference counts: a slow display is no reason to draw less.
 */
export function pickCount(fewMs: number, allMs: number): number {
  const slower = allMs / fewMs;
  const share = Math.min(1, Math.max(0, (1.5 - slower) / (1.5 - 1.1)));
  return Math.round(FEWEST_POINTS + (MOST_POINTS - FEWEST_POINTS) * (Number.isFinite(share) ? share : 0));
}

/** How many points fade at once when the number drawn goes down. */
const LAST_FEW = 40;

/**
 * Times some frames with the fewest points and then with all of them. Give it
 * the length of each frame, and it returns how many points to draw whenever that
 * changes: all of them for the second half, and then its choice.
 */
export function createCountPicker(skip = 90, want = 45) {
  let times: number[] = [];
  let seen = 0;
  let few = 0;
  let done = false;
  return (frameMs: number): number | null => {
    // A gap this long is a hidden tab or a stall, and says nothing about drawing.
    if (done || !(frameMs > 0) || frameMs > 250 || ++seen <= skip) return null;
    if (times.push(frameMs) < want) return null;
    const usual = times.sort((a, b) => a - b)[want >> 1]!;
    times = [];
    seen = 0;
    if (!few) {
      few = usual;
      return MOST_POINTS;
    }
    done = true;
    return pickCount(few, usual);
  };
}

export type Mood = {
  /** The voice is being heard. */
  speaking: boolean;
  /** A shape is on its way in. */
  forming: boolean;
  /** How loud the voice is, from 0 to 1, which hurries the currents a little more. */
  loud?: number;
};

const STILL: Mood = { speaking: false, forming: false };

export function createAmbient(first: Box, edge: number, count = MOST_POINTS) {
  const random = seeded(23);
  const positions = new Float32Array(count * 3);
  /** How much each point shows, up to PEAK. */
  const lights = new Float32Array(count);
  const sizes = new Float32Array(count);
  const own = new Float32Array(count);
  let box = first;
  let margin = edge;
  for (let i = 0; i < count; i++) {
    positions[i * 3] = box.left + random() * (box.right - box.left);
    positions[i * 3 + 1] = box.bottom + random() * (box.top - box.bottom);
    positions[i * 3 + 2] = random() < IN_FRONT ? 0.2 + random() * (NEAR - 0.2) : FAR + random() * (0 - FAR);
    sizes[i] = SMALLEST + random() * (LARGEST - SMALLEST);
    own[i] = 0.75 + 0.25 * random();
  }

  /** Where the currents alone have taken each point, across and up. */
  const carried = new Float64Array(count * 2);
  for (let i = 0; i < count; i++) {
    carried[i * 2] = positions[i * 3]!;
    carried[i * 2 + 1] = positions[i * 3 + 1]!;
  }
  const currents = createCurrents(box.right - box.left, box.top - box.bottom);
  const v = new Float64Array(2);
  let time = 0;
  let boost = 0;
  /** How far drawn in, from 0 to 1, and the same a moment behind so that it sets off gently. */
  let lead = 0;
  let pull = 0;
  /** Points below this number show, the last few of them less. It is on its way to `target`. */
  let shown = Math.min(FEWEST_POINTS, count);
  let target = shown;

  /** Moves on by `dt` seconds, or a little of that after a long gap. With 0 it only works out the light. */
  function step(dt: number, mood: Mood): void {
    const s = Math.min(Math.max(dt, 0) || 0, MAX_STEP_S);
    time += s;
    boost += ((mood.speaking ? SPEAKING_BOOST : 0) + LOUD_BOOST * (mood.loud ?? 0) - boost) * (1 - Math.exp(-1.5 * s));
    const drawing = 1 - Math.exp(-(mood.forming ? DRAW_RATE : LET_GO_RATE) * s);
    lead += ((mood.forming ? 1 : 0) - lead) * drawing;
    pull += (lead - pull) * drawing;
    // Those that have just faded out are done once more, so that they are left dark.
    const used = Math.min(count, Math.ceil(shown));
    shown += (target - shown) * (1 - Math.exp(-2 * s));
    const last = Math.max(used, Math.min(count, Math.ceil(shown)));
    currents.at(time);
    const width = box.right - box.left;
    const height = box.top - box.bottom;
    const roomy = width > 2 * margin && height > 2 * margin;
    for (let i = 0; i < last; i++) {
      const a = i * 3;
      let x = carried[i * 2]!;
      let y = carried[i * 2 + 1]!;
      const z = positions[a + 2]!;
      currents.flow(x, y, z, v);
      const deep = Math.max(0, z / FAR);
      const pace = (1 - (1 - DEEP_SPEED) * deep) * (1 + boost) * s;
      x += v[0]! * pace;
      y += v[1]! * pace;
      // Out at one side and in at the other, where nothing shows.
      if (roomy) {
        if (x < box.left) x += width;
        else if (x > box.right) x -= width;
        if (y < box.bottom) y += height;
        else if (y > box.top) y -= height;
      }
      carried[i * 2] = x;
      carried[i * 2 + 1] = y;
      const r = Math.sqrt(x * x + y * y);
      // Strongest just outside the shape, and nothing in its middle or far away.
      const near = smooth((r - 0.7) / 0.5) * (1 - smooth((r - 1.3) / 1.2));
      const scale = r > 0 ? 1 - (PULL * pull * near) / r : 1;
      positions[a] = x * scale;
      positions[a + 1] = y * scale;

      const inside = Math.min(x - box.left, box.right - x, y - box.bottom, box.top - y);
      // Points in a stream show a little more than those in slack water, which is what makes one visible.
      const streaming = Math.min(1, Math.sqrt(v[0]! * v[0]! + v[1]! * v[1]!) / (TOP_SPEED * 0.7));
      let light = PEAK * own[i]! * (1 - 0.25 * deep) * (0.6 + 0.4 * streaming);
      light *= roomy ? smooth(inside / margin) : 0;
      if (z > 0) light *= smooth((r - 1.25) / 0.3);
      light *= Math.min(1, Math.max(0, (shown - i) / LAST_FEW));
      lights[i] = light;
    }
  }
  step(0, STILL);

  return {
    /** x, y and z of each point. The same array throughout. */
    positions,
    lights,
    sizes,
    step,
    /** Fits the field to a canvas of another size. */
    resize(next: Box, nextEdge: number): void {
      const sx = (next.right - next.left) / (box.right - box.left);
      const sy = (next.top - next.bottom) / (box.top - box.bottom);
      for (let i = 0; i < count; i++) {
        carried[i * 2] = next.left + (carried[i * 2]! - box.left) * sx;
        carried[i * 2 + 1] = next.bottom + (carried[i * 2 + 1]! - box.bottom) * sy;
      }
      currents.fit(next.right - next.left, next.top - next.bottom);
      box = next;
      margin = nextEdge;
      step(0, STILL);
    },
    /** Shows this many, the others fading in or out. It starts with the fewest. */
    setCount(n: number): void {
      target = n < count ? n : count + LAST_FEW;
    },
    /** How many need drawing. */
    get drawn() {
      return Math.min(count, Math.ceil(shown));
    },
  };
}
