/**
 * What a shape is, and how points are spread over one. A shape is data: a drawing
 * in a unit square (x to the right, y up), a motion, and the words that call it up.
 */
import type { Word } from '../keywords';
import type { Family } from '../sfx';
import type { Act } from './marks';

export type XY = readonly [x: number, y: number];

/** One piece of a drawing: a stroke along a line or an arc, or a filled area. */
export type Piece = (
  | { line: readonly XY[] }
  /** Centre x and y, radius, then the start and end angle in degrees, anticlockwise from the right. */
  | { arc: readonly [cx: number, cy: number, radius: number, from: number, to: number]; ry?: number }
  | { fill: readonly XY[] }
) & {
  /** Stroke width, from 0 to 1. */
  width?: number;
  /** Share of the points, against the other pieces. 1 is normal. */
  weight?: number;
  /** A name the motion can refer to. */
  part?: string;
};

/** The motions the engine knows. Each starts from rest. */
export type Motion =
  /** Turns a little to each side about the vertical axis. */
  | { kind: 'sway'; seconds: number; degrees: number }
  /** Rocks to each side in the plane of the screen. */
  | { kind: 'rock'; seconds: number; degrees: number }
  /** Parts go round clockwise, each in its own number of seconds, about `pivot` or a pivot of their own. */
  | { kind: 'hands'; pivot: XY; turns: Readonly<Record<string, number>>; pivots?: Readonly<Record<string, XY>> }
  /** A part swings up and back about a level hinge. */
  | { kind: 'flap'; part: string; hinge: number; seconds: number; degrees: number }
  /** Swells and shrinks, or one part does about a centre of its own. */
  | { kind: 'pulse'; seconds: number; amount: number; part?: string; centre?: XY }
  /** Parts rise from a base line one after another, stand, and sink together. */
  | { kind: 'grow'; parts: readonly string[]; base: number; seconds: number }
  /** The strokes are drawn from start to end, stand, and are drawn back. */
  | { kind: 'draw'; seconds: number }
  /** The light fades to `low` and back. */
  | { kind: 'flash'; seconds: number; low: number }
  /** Floats a little to each side of its place, whole or in part. */
  | { kind: 'bob'; seconds: number; x?: number; y?: number; part?: string }
  /** Moves away to one side and back, whole or in part. */
  | { kind: 'shift'; seconds: number; x?: number; y?: number; part?: string }
  /** Turns over in the plane of the screen, then rests. */
  | { kind: 'flip'; seconds: number }
  /** Parts light up one after another, and are down to `low` between. */
  | { kind: 'signal'; parts: readonly string[]; seconds: number; low: number }
  /** Parts fall by `distance`, fading, and start again from the top. */
  | { kind: 'fall'; parts: readonly string[]; seconds: number; distance: number }
  /** Each part named acts out its own marks. Starts again after `seconds`, or with `once` stays as it ends. */
  | { kind: 'acts'; seconds: number; once?: boolean; acts: Readonly<Record<string, Act>> };

export type Shape = Word & {
  /** Sentence case, for people to read. */
  label: string;
  /** What it is about, which picks its sound. */
  family: Family;
  /** It tells of a failure or an outage, so a strong word for it may break into another shape's story. */
  urgent?: boolean;
  outline: readonly Piece[];
  /** One motion, or several at once, each on top of the one before. */
  motion: Motion | readonly Motion[];
  /** Thickness front to back, on the scale of the unit square. */
  depth?: number;
  /**
   * It tells a short story, and is held for this many seconds to do so, up to 6, before another shape may take
   * its place. Only one that is `urgent` may do so sooner.
   * With `once` it leaves as soon as the story is over, whatever is being said.
   */
  scene?: { seconds: number; once?: boolean };
  /** Red, green and blue to 255. Without one the shape keeps the sphere's colour. */
  tint?: readonly [number, number, number];
};

export type Samples = {
  /** x and y in the unit square, z about 0. */
  positions: Float32Array;
  /** x and y of the middle of the stroke beside each point, or of the point itself in a filled area. */
  centres: Float32Array;
  /** How far along all the strokes the point is, from 0 to 1. */
  along: Float32Array;
  /** Index into `parts` of the piece each point is on. */
  part: Uint8Array;
  parts: string[];
  /** Pairs of points to join with a line, all within one piece. */
  links: Uint16Array;
};

const DEFAULT_WIDTH = 0.035;
const DEFAULT_DEPTH = 0.1;
/** How many units of stroke one unit of filled area counts for. */
const FILL_LENGTH = 14;
const ARC_STEP = 3;

/** Repeatable numbers from 0 to 1. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (text: string) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

/** A stroke as a run of straight steps. */
function track(piece: Piece): readonly XY[] {
  if ('line' in piece) return piece.line;
  if ('fill' in piece) return piece.fill;
  const [cx, cy, radius, from, to] = piece.arc;
  const steps = Math.max(2, Math.ceil(Math.abs(to - from) / ARC_STEP));
  return Array.from({ length: steps + 1 }, (_, i): XY => {
    const angle = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return [cx + radius * Math.cos(angle), cy + (piece.ry ?? radius) * Math.sin(angle)];
  });
}

const lengths = (points: readonly XY[]): number[] =>
  points.slice(1).map(([x, y], i) => Math.hypot(x - points[i]![0], y - points[i]![1]));
const total = (values: readonly number[]) => values.reduce((sum, v) => sum + v, 0);

function area(points: readonly XY[]): number {
  return Math.abs(
    total(points.map(([x, y], i) => {
      const [nx, ny] = points[(i + 1) % points.length]!;
      return (x * ny - nx * y) / 2;
    })),
  );
}

function inside(points: readonly XY[], x: number, y: number): boolean {
  let hit = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[i]!;
    const [bx, by] = points[j]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
}

/** `count` split in proportion to `weights`, to the last point. */
function shares(weights: readonly number[], count: number): number[] {
  const sum = total(weights);
  const exact = weights.map((w) => (w / sum) * count);
  const whole = exact.map(Math.floor);
  const order = exact.map((_, i) => i).sort((a, b) => exact[b]! - whole[b]! - (exact[a]! - whole[a]!));
  for (let i = 0, left = count - total(whole); i < left; i++) whole[order[i]!]! += 1;
  return whole;
}

/** The closest point to `i` of those from `first` up to `end`. */
function nearest(positions: Float32Array, i: number, first: number, end: number): number {
  let best = i;
  let least = Infinity;
  for (let j = first; j < end; j++) {
    if (j === i) continue;
    const d = (positions[i * 3]! - positions[j * 3]!) ** 2 + (positions[i * 3 + 1]! - positions[j * 3 + 1]!) ** 2;
    if (d < least) [best, least] = [j, d];
  }
  return best;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Spreads exactly `count` points over a shape: at equal steps along each stroke
 * and across its width, and evenly over filled areas. The same every time.
 */
export function sample(shape: Shape, count: number): Samples {
  const random = seeded(hash(shape.id));
  const depth = shape.depth ?? DEFAULT_DEPTH;
  const tracks = shape.outline.map(track);
  const strokes = shape.outline.map((piece, i) => ('fill' in piece ? 0 : total(lengths(tracks[i]!))));
  const wanted = shares(
    shape.outline.map(
      (piece, i) => ('fill' in piece ? area(piece.fill) * FILL_LENGTH : strokes[i]!) * (piece.weight ?? 1),
    ),
    count,
  );
  const parts = [...new Set(shape.outline.map((piece) => piece.part ?? ''))];
  const out: Samples = {
    positions: new Float32Array(count * 3),
    centres: new Float32Array(count * 2),
    along: new Float32Array(count),
    part: new Uint8Array(count),
    parts,
    links: new Uint16Array(),
  };
  const links: number[] = [];
  const drawn = total(strokes) || 1;
  let before = 0;
  let next = 0;
  const put = (piece: Piece, x: number, y: number, cx: number, cy: number, along: number): void => {
    out.positions.set([clamp(x), clamp(y), (random() - 0.5) * depth], next * 3);
    out.centres.set([cx, cy], next * 2);
    out.along[next] = along;
    out.part[next] = parts.indexOf(piece.part ?? '');
    next += 1;
  };

  shape.outline.forEach((piece, p) => {
    const points = tracks[p]!;
    const share = wanted[p]!;
    const first = next;
    if ('fill' in piece) {
      const xs = points.map(([x]) => x);
      const ys = points.map(([, y]) => y);
      const [left, bottom] = [Math.min(...xs), Math.min(...ys)];
      const [wide, high] = [Math.max(...xs) - left, Math.max(...ys) - bottom];
      // Steps of the two-dimensional golden ratio cover an area evenly at any count.
      for (let made = 0, i = 1; made < share; i++) {
        const x = left + ((i * 0.7548776662466927) % 1) * wide;
        const y = bottom + ((i * 0.5698402909980532) % 1) * high;
        if (!inside(points, x, y)) continue;
        put(piece, x, y, x, y, 0);
        made += 1;
      }
      for (let i = first; i < next; i++) {
        const j = nearest(out.positions, i, first, next);
        // Two points that are each other's nearest are joined once.
        if (j > i || (j < i && nearest(out.positions, j, first, next) !== i)) links.push(i, j);
      }
      return;
    }
    const steps = lengths(points);
    const width = piece.width ?? DEFAULT_WIDTH;
    for (let i = 0, step = 0, passed = 0; i < share; i++) {
      const at = ((i + 0.5) / share) * strokes[p]!;
      while (step < steps.length - 1 && passed + steps[step]! < at) passed += steps[step++]!;
      const [ax, ay] = points[step]!;
      const [bx, by] = points[step + 1]!;
      const t = (at - passed) / steps[step]!;
      const cx = ax + (bx - ax) * t;
      const cy = ay + (by - ay) * t;
      const across = (((i * 0.6180339887498949) % 1) - 0.5) * width;
      put(
        piece,
        cx - ((by - ay) / steps[step]!) * across,
        cy + ((bx - ax) / steps[step]!) * across,
        cx,
        cy,
        (before + at) / drawn,
      );
      // Steps across the width make this a zigzag, which reads as a lit ribbon.
      if (i) links.push(next - 2, next - 1);
    }
    before += strokes[p]!;
  });
  out.links = Uint16Array.from(links);
  return out;
}
