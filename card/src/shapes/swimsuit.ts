import { mirrored } from './draw';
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

export const swimsuit: Shape = {
  id: 'swimsuit',
  label: 'Swimsuit',
  family: 'travel',
  keywords: ['swimsuit', 'swimsuits', 'bathing suit', 'bathing suits', 'swimwear', 'bikini', 'bikinis'],
  outline: [
    // The strap and the side, in at the waist, then the cut of the leg.
    ...mirrored(smooth([[0.35, 0.97], [0.33, 0.84], [0.26, 0.72], [0.29, 0.58], [0.32, 0.48], [0.27, 0.34], [0.23, 0.22]]), { width: 0.045 }),
    ...mirrored(smooth([[0.23, 0.22], [0.34, 0.18], [0.42, 0.1], [0.45, 0.03]]), { width: 0.042 }),
    { line: [[0.45, 0.03], [0.55, 0.03]], width: 0.042 },
    // The neckline.
    { line: smooth([[0.35, 0.97], [0.38, 0.82], [0.44, 0.73], [0.5, 0.71], [0.56, 0.73], [0.62, 0.82], [0.65, 0.97]]), width: 0.036 },
    // The stripes.
    { line: [[0.28, 0.62], [0.72, 0.62]], width: 0.028 },
    { line: [[0.31, 0.53], [0.69, 0.53]], width: 0.028 },
    { line: [[0.31, 0.44], [0.69, 0.44]], width: 0.028 },
    { line: [[0.28, 0.35], [0.72, 0.35]], width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 4.5, degrees: 32 },
};
