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

export const bowTie: Shape = {
  id: 'bow-tie',
  label: 'Bow tie',
  family: 'good news',
  keywords: ['bow tie', 'bow ties', 'bowtie', 'black tie', 'tuxedo', 'tuxedos'],
  except: ['bow tie pasta', 'bowtie pasta'],
  outline: [
    // The two wings.
    ...mirrored(smooth([[0.42, 0.59], [0.28, 0.67], [0.12, 0.77], [0.05, 0.75], [0.03, 0.62], [0.045, 0.5], [0.03, 0.38], [0.05, 0.25], [0.12, 0.23], [0.28, 0.33], [0.42, 0.41]]), { width: 0.045 }),
    { line: rounded(0.41, 0.38, 0.59, 0.62, 0.05), width: 0.042 },
    // The folds.
    ...mirrored(smooth([[0.4, 0.54], [0.3, 0.57], [0.19, 0.63]]), { width: 0.026 }),
    ...mirrored(smooth([[0.4, 0.46], [0.3, 0.43], [0.19, 0.37]]), { width: 0.026 }),
    ...mirrored([[0.47, 0.42], [0.47, 0.58]], { width: 0.018 }),
  ],
  motion: { kind: 'rock', seconds: 2.2, degrees: 10 },
};
