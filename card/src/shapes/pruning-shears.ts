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

export const pruningShears: Shape = {
  id: 'pruning-shears',
  label: 'Pruning shears',
  family: 'tools',
  keywords: ['pruning shears', 'pruning', 'pruner', 'pruners', 'secateurs', 'garden shears', 'prune the roses', 'prune the bushes', 'trim the hedges', 'trim the bushes', 'deadheading'],
  outline: [
    // The cutting blade, broad and curved, and the hook it closes on.
    { line: [...smooth([[0.45, 0.58], [0.31, 0.7], [0.3, 0.85], [0.41, 0.98]]), ...smooth([[0.41, 0.98], [0.44, 0.82], [0.54, 0.63]]).slice(1)], width: 0.04 },
    { line: [...smooth([[0.56, 0.6], [0.7, 0.67], [0.77, 0.79], [0.71, 0.94]]), ...smooth([[0.71, 0.94], [0.67, 0.8], [0.54, 0.68]]).slice(1)], width: 0.04 },
    { arc: [0.5, 0.58, 0.045, 0, 360], width: 0.034 },
    // Two long grips with a spring between.
    ...mirrored(smooth([[0.45, 0.56], [0.29, 0.46], [0.2, 0.26], [0.22, 0.06], [0.28, 0.02], [0.33, 0.07], [0.32, 0.25], [0.39, 0.4], [0.5, 0.52]]), { width: 0.042 }),
    { line: [[0.38, 0.35], [0.42, 0.4], [0.46, 0.31], [0.5, 0.4], [0.54, 0.31], [0.58, 0.4], [0.62, 0.35]], width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 9 },
};
