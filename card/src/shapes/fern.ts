import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((end, i) => {
    const [before, start, after] = [points[i - 1] ?? points[i]!, points[i]!, points[i + 2] ?? end];
    return Array.from({ length: 7 }, (_, k): XY => {
      const t = k / 6;
      const along = (axis: 0 | 1): number => {
        const [a, b, c, d] = [before[axis], start[axis], end[axis], after[axis]];
        return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      };
      return [along(0), along(1)];
    }).slice(i ? 1 : 0);
  });

const spine = smooth([[0.3, 0.03], [0.34, 0.3], [0.48, 0.6], [0.8, 0.9]]);
/** Pairs of leaflets, shorter towards the tip, each bent a little forward. */
const leaflets = Array.from({ length: 15 }, (_, k) => k + 3).flatMap((i): Piece[] => {
  const [from, next] = [spine[i]!, spine[i + 1]!];
  const way = (Math.atan2(next[1] - from[1], next[0] - from[0]) * 180) / Math.PI;
  const long = 0.36 - i * 0.0175;
  return [1, -1].map((side) => ({
    line: smooth([from, around(from, long * 0.55, way + side * 74), around(from, long, way + side * 60)]),
    width: 0.034,
  }));
});
/** A young frond, still rolled up. */
const curl = Array.from({ length: 31 }, (_, i): XY => around([0.8, 0.29], 0.09 - i * 0.0025, i * 18));

export const fern: Shape = {
  id: 'fern',
  label: 'Fern',
  family: 'home',
  keywords: ['fern', 'ferns', 'boston fern', 'maidenhair fern', 'fern frond', 'fronds', 'fiddlehead', 'fiddleheads'],
  outline: [
    { line: spine, width: 0.036 },
    ...leaflets,
    { line: [...smooth([[0.7, 0.03], [0.83, 0.1], [0.89, 0.29]]), ...curl.slice(1)], width: 0.034 },
  ],
  motion: { kind: 'rock', seconds: 4.2, degrees: 6 },
};
