import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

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

export const sandal: Shape = {
  id: 'sandal',
  label: 'Sandals',
  family: 'travel',
  keywords: ['sandal', 'sandals', 'flip flops', 'beach shoes', 'open toed shoes'],
  outline: [
    // Two soles from above, wider at the toes.
    ...mirrored(smooth([[0.27, 0.95], [0.13, 0.9], [0.05, 0.74], [0.08, 0.54], [0.14, 0.38], [0.12, 0.2], [0.17, 0.08], [0.28, 0.04], [0.39, 0.09], [0.43, 0.22], [0.41, 0.4], [0.44, 0.6], [0.45, 0.78], [0.38, 0.91], [0.27, 0.95]]), { width: 0.042 }),
    // The straps, from between the toes to each side.
    ...mirrored(smooth([[0.29, 0.78], [0.2, 0.68], [0.12, 0.48]]), { width: 0.045, weight: 1.3 }),
    ...mirrored(smooth([[0.29, 0.78], [0.38, 0.66], [0.42, 0.48]]), { width: 0.045, weight: 1.3 }),
    ...[0.29, 0.71].map((x): Piece => ({ fill: disc(x, 0.79, 0.028), weight: 1.3 })),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 8 },
};
