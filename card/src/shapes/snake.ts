import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A smooth curve through the points given, or a loop when `closed`. */
const smooth = (points: readonly XY[], closed = false): XY[] => {
  const n = points.length;
  const at = (i: number): XY => (closed ? points[(i + n) % n]! : points[Math.min(n - 1, Math.max(0, i))]!);
  const curve = Array.from({ length: (closed ? n : n - 1) * 6 }, (_, k): XY => {
    const [i, t] = [Math.floor(k / 6), (k % 6) / 6];
    const along = (axis: 0 | 1): number => {
      const [a, b, c, d] = [at(i - 1)[axis], at(i)[axis], at(i + 1)[axis], at(i + 2)[axis]];
      return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    };
    return [along(0), along(1)];
  });
  return [...curve, at(closed ? 0 : n - 1)];
};

/** From the tip of the tail to the back of the head. */
const SPINE = smooth([[0.97, 0.24], [0.84, 0.12], [0.6, 0.1], [0.34, 0.12], [0.18, 0.24], [0.3, 0.38], [0.54, 0.4], [0.78, 0.46], [0.86, 0.62], [0.74, 0.77], [0.54, 0.82], [0.35, 0.83]]);
/** One edge of the body, which widens from the tail. */
const side = (way: 1 | -1): XY[] =>
  SPINE.map(([x, y], i): XY => {
    const [ax, ay] = SPINE[Math.max(0, i - 1)]!;
    const [bx, by] = SPINE[Math.min(SPINE.length - 1, i + 1)]!;
    const out = (way * 0.06 * Math.min(1, i / 18)) / Math.hypot(bx - ax, by - ay);
    return [x - (by - ay) * out, y + (bx - ax) * out];
  });

export const snake: Shape = {
  id: 'snake',
  label: 'Snake',
  family: 'home',
  keywords: ['snake', 'snakes', 'rattlesnake'],
  outline: [
    { line: side(1), width: 0.036 },
    { line: side(-1), width: 0.036 },
    { line: smooth([[0.35, 0.89], [0.24, 0.93], [0.12, 0.87], [0.1, 0.78], [0.2, 0.71], [0.35, 0.77]]), width: 0.036 },
    { fill: disc(0.22, 0.85, 0.026), weight: 2.4 },
    { line: [[0.1, 0.8], [0.03, 0.76], [0.01, 0.8]], width: 0.018, part: 'tongue' },
    { line: [[0.03, 0.76], [0.02, 0.7]], width: 0.018, part: 'tongue' },
    ...[16, 21, 26, 31, 36, 41].map((i): Piece => ({ fill: disc(...SPINE[i]!, 0.016), weight: 1.6 })),
  ],
  motion: [
    { kind: 'sway', seconds: 4, degrees: 24 },
    { kind: 'shift', part: 'tongue', seconds: 1, x: 0.05 },
  ],
};
