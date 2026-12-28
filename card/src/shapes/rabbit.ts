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

export const rabbit: Shape = {
  id: 'rabbit',
  label: 'Rabbit',
  family: 'home',
  keywords: ['rabbit', 'rabbits', 'bunny', 'bunnies'],
  outline: [
    { arc: [0.5, 0.3, 0.29, 113, 427], ry: 0.26, width: 0.042 },
    ...mirrored(smooth([[0.385, 0.54], [0.27, 0.72], [0.24, 0.9], [0.31, 0.98], [0.41, 0.88], [0.47, 0.7], [0.48, 0.555]]), { width: 0.042 }),
    ...mirrored(smooth([[0.41, 0.62], [0.35, 0.76], [0.31, 0.88]]), { width: 0.024 }),
    { line: [[0.48, 0.555], [0.52, 0.555]], width: 0.042 },
    { fill: disc(0.39, 0.36, 0.034), weight: 2.4 },
    { fill: disc(0.61, 0.36, 0.034), weight: 2.4 },
    { fill: [[0.455, 0.285], [0.545, 0.285], [0.5, 0.235]], weight: 2.2 },
    { line: smooth([[0.4, 0.19], [0.45, 0.17], [0.5, 0.23], [0.55, 0.17], [0.6, 0.19]]), width: 0.022 },
    { line: [[0.465, 0.17], [0.465, 0.1], [0.535, 0.1], [0.535, 0.17]], width: 0.02 },
    ...mirrored([[0.32, 0.25], [0.1, 0.29]], { width: 0.016 }),
    ...mirrored([[0.32, 0.21], [0.12, 0.16]], { width: 0.016 }),
  ],
  motion: { kind: 'bob', seconds: 1.4, y: 0.03 },
};
