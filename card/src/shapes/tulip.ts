import { mirrored } from './draw';
import type { Shape, XY } from './shape';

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

/** A long leaf from the foot of the stem. */
const leaf = smooth([[0.5, 0.04], [0.34, 0.16], [0.24, 0.36], [0.2, 0.58], [0.36, 0.42], [0.46, 0.24], [0.5, 0.04]]);

export const tulip: Shape = {
  id: 'tulip',
  label: 'Tulip',
  family: 'home',
  keywords: ['tulips', 'tulip', 'tulip bulb', 'tulip bulbs', 'spring bulbs', 'tulip festival', 'tulip garden', 'tulip season'],
  outline: [
    // The cup, with its three points.
    { line: [...smooth([[0.5, 0.5], [0.35, 0.55], [0.28, 0.72], [0.31, 0.95]]), ...smooth([[0.31, 0.95], [0.38, 0.9], [0.42, 0.84]]).slice(1)], width: 0.044 },
    { line: [...smooth([[0.5, 0.5], [0.65, 0.55], [0.72, 0.72], [0.69, 0.95]]), ...smooth([[0.69, 0.95], [0.62, 0.9], [0.58, 0.84]]).slice(1)], width: 0.044 },
    ...mirrored(smooth([[0.5, 0.98], [0.42, 0.84], [0.39, 0.7], [0.43, 0.57], [0.5, 0.5]]), { width: 0.038 }),
    { line: [[0.5, 0.5], [0.5, 0.03]], width: 0.044 },
    ...mirrored(leaf, { width: 0.036 }),
  ],
  motion: { kind: 'rock', seconds: 3.8, degrees: 7 },
};
