import { mirrored } from './draw';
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

export const fox: Shape = {
  id: 'fox',
  label: 'Fox',
  family: 'home',
  keywords: ['fox', 'foxes', 'red fox', 'arctic fox', 'fox cub'],
  except: ['fox news', 'fox sports', 'fox business', 'on fox', 'fox channel', 'megan fox', 'michael j fox', 'fox nation'],
  outline: [
    // Tall ears, wide cheeks and a narrow snout.
    ...mirrored([[0.5, 0.74], [0.35, 0.74], [0.13, 0.97], [0.1, 0.6], [0.03, 0.4], [0.24, 0.29], [0.42, 0.1], [0.5, 0.05]], { width: 0.042 }),
    ...mirrored([[0.18, 0.67], [0.18, 0.83], [0.29, 0.72]], { width: 0.024 }),
    // The edge of the white cheeks.
    ...mirrored(smooth([[0.07, 0.41], [0.2, 0.44], [0.34, 0.4], [0.42, 0.28], [0.44, 0.14]]), { width: 0.026 }),
    { fill: [[0.25, 0.56], [0.33, 0.57], [0.4, 0.48], [0.3, 0.49]], weight: 2.4 },
    { fill: [[0.75, 0.56], [0.67, 0.57], [0.6, 0.48], [0.7, 0.49]], weight: 2.4 },
    { fill: smooth([[0.43, 0.13], [0.5, 0.15], [0.57, 0.13], [0.5, 0.05]], true), weight: 2.2 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 8 },
};
