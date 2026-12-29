import { mirrored } from './draw';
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

export const earrings: Shape = {
  id: 'earrings',
  label: 'Earrings',
  family: 'home',
  keywords: ['earring', 'earrings', 'pair of earrings', 'hoop earrings', 'pierced ears', 'ear piercing'],
  outline: [
    // Two hooks, each with a bead and a drop below.
    ...mirrored(smooth([[0.1, 0.72], [0.1, 0.86], [0.17, 0.95], [0.25, 0.9], [0.26, 0.78], [0.26, 0.68]]), { width: 0.032 }),
    ...[0.26, 0.74].map((x): Piece => ({ arc: [x, 0.62, 0.05, 0, 360], width: 0.034 })),
    ...mirrored(smooth([[0.26, 0.56], [0.21, 0.43], [0.12, 0.29], [0.1, 0.17], [0.16, 0.07], [0.26, 0.04], [0.36, 0.07], [0.42, 0.17], [0.4, 0.29], [0.31, 0.43], [0.26, 0.56]]), { width: 0.042 }),
    ...mirrored(smooth([[0.26, 0.38], [0.2, 0.25], [0.2, 0.16], [0.26, 0.12], [0.32, 0.16], [0.32, 0.25], [0.26, 0.38]]), { width: 0.024 }),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 8 },
};
