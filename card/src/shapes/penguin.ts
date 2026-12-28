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

export const penguin: Shape = {
  id: 'penguin',
  label: 'Penguin',
  family: 'home',
  keywords: ['penguin', 'penguins'],
  outline: [
    { line: smooth([[0.5, 0.97], [0.35, 0.9], [0.3, 0.74], [0.25, 0.56], [0.22, 0.32], [0.32, 0.14], [0.5, 0.1], [0.68, 0.14], [0.78, 0.32], [0.75, 0.56], [0.7, 0.74], [0.65, 0.9]], true), width: 0.042 },
    // The white of its face and front.
    { line: smooth([[0.5, 0.82], [0.42, 0.86], [0.36, 0.76], [0.4, 0.62], [0.32, 0.42], [0.35, 0.24], [0.5, 0.18], [0.65, 0.24], [0.68, 0.42], [0.6, 0.62], [0.64, 0.76], [0.58, 0.86]], true), width: 0.026 },
    { fill: disc(0.435, 0.76, 0.026), weight: 2.4 },
    { fill: disc(0.565, 0.76, 0.026), weight: 2.4 },
    { fill: [[0.44, 0.7], [0.56, 0.7], [0.5, 0.61]], weight: 1.8 },
    ...mirrored(smooth([[0.27, 0.62], [0.14, 0.48], [0.08, 0.3], [0.15, 0.29], [0.22, 0.38]]), { width: 0.038 }),
    ...mirrored(smooth([[0.44, 0.1], [0.42, 0.03], [0.24, 0.03], [0.3, 0.12]]), { width: 0.036 }),
  ],
  motion: { kind: 'rock', seconds: 1.8, degrees: 9 },
};
