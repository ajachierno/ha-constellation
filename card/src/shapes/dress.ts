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

export const dress: Shape = {
  id: 'dress',
  label: 'Dress',
  family: 'home',
  keywords: ['a dress', 'the dress', 'your dress', 'dresses', 'wedding dress', 'sundress', 'prom dress', 'evening gown', 'ball gown'],
  except: ['dress code', 'dress rehearsal', 'dress shirt', 'dress shoes'],
  outline: [
    // The shoulder, the armhole, the waist and the flare of the skirt.
    ...mirrored(smooth([[0.37, 0.96], [0.29, 0.95], [0.32, 0.85], [0.28, 0.77], [0.33, 0.66], [0.36, 0.58]]), { width: 0.042 }),
    ...mirrored(smooth([[0.36, 0.55], [0.29, 0.4], [0.18, 0.22], [0.07, 0.1]]), { width: 0.045 }),
    { arc: [0.5, 0.96, 0.13, 180, 360], ry: 0.13, width: 0.036 },
    { line: rounded(0.35, 0.53, 0.65, 0.59, 0.02), width: 0.026 },
    // The hem and the folds.
    { arc: [0.5, 0.1, 0.43, 180, 360], ry: 0.06, width: 0.045 },
    ...mirrored([[0.46, 0.5], [0.41, 0.3], [0.36, 0.12]], { width: 0.022 }),
    ...mirrored([[0.41, 0.5], [0.33, 0.34], [0.25, 0.2]], { width: 0.018 }),
  ],
  motion: { kind: 'sway', seconds: 4.5, degrees: 32 },
};
