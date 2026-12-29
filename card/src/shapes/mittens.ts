import { mirrored, rounded } from './draw';
import type { Shape, XY } from './shape';

/** A curve through all the points. */
const smooth = (points: readonly XY[]): XY[] =>
  points.flatMap((b, i): XY[] => {
    const c = points[i + 1];
    if (!c) return [b];
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    return [0, 0.2, 0.4, 0.6, 0.8].map((t): XY => {
      const on = (k: 0 | 1) => b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k])));
      return [on(0), on(1)];
    });
  });

export const mittens: Shape = {
  id: 'mittens',
  label: 'Mittens',
  family: 'weather',
  keywords: ['mitten', 'mittens', 'wool mittens', 'hat and mittens'],
  outline: [
    // A pair, thumbs to the middle.
    ...mirrored(smooth([[0.11, 0.33], [0.06, 0.5], [0.05, 0.7], [0.1, 0.86], [0.2, 0.92], [0.29, 0.86], [0.33, 0.72], [0.33, 0.58]]), { width: 0.042 }),
    ...mirrored(smooth([[0.33, 0.58], [0.38, 0.65], [0.44, 0.66], [0.46, 0.59], [0.42, 0.48], [0.34, 0.33]]), { width: 0.042 }),
    { line: rounded(0.05, 0.1, 0.41, 0.31, 0.03), width: 0.038 },
    { line: rounded(0.59, 0.1, 0.95, 0.31, 0.03), width: 0.038 },
    ...mirrored([[0.15, 0.13], [0.15, 0.28]], { width: 0.022 }),
    ...mirrored([[0.23, 0.13], [0.23, 0.28]], { width: 0.022 }),
    ...mirrored([[0.31, 0.13], [0.31, 0.28]], { width: 0.022 }),
    // A knitted zigzag.
    ...mirrored([[0.07, 0.62], [0.12, 0.7], [0.18, 0.62], [0.24, 0.7], [0.3, 0.62]], { width: 0.026 }),
  ],
  motion: { kind: 'rock', seconds: 2.2, degrees: 9 },
};
