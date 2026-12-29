import { disc, mirrored } from './draw';
import type { Shape, XY } from './shape';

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

export const koala: Shape = {
  id: 'koala',
  label: 'Koala',
  family: 'home',
  keywords: ['koala', 'koalas', 'koala bear', 'koala bears'],
  outline: [
    { arc: [0.5, 0.46, 0.3, 0, 360], ry: 0.33, width: 0.042 },
    // Great fluffy ears.
    ...mirrored(smooth([[0.34, 0.76], [0.29, 0.87], [0.19, 0.86], [0.13, 0.89], [0.09, 0.8], [0.03, 0.76], [0.07, 0.67], [0.04, 0.58], [0.13, 0.54], [0.2, 0.52]]), { width: 0.042 }),
    ...mirrored(smooth([[0.26, 0.76], [0.17, 0.77], [0.14, 0.68], [0.19, 0.61]]), { width: 0.026 }),
    // The big nose.
    { fill: smooth([[0.5, 0.57], [0.565, 0.5], [0.575, 0.38], [0.5, 0.32], [0.425, 0.38], [0.435, 0.5]], true), weight: 1.1 },
    { fill: disc(0.35, 0.54, 0.034), weight: 2.4 },
    { fill: disc(0.65, 0.54, 0.034), weight: 2.4 },
    { line: smooth([[0.42, 0.25], [0.5, 0.22], [0.58, 0.25]]), width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 4.6, degrees: 6 },
};
