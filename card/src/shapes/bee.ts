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

export const bee: Shape = {
  id: 'bee',
  label: 'Bee',
  family: 'home',
  keywords: ['bee', 'bees', 'beehive', 'bumblebee', 'honey bee', 'honey bees', 'wasp', 'wasps'],
  outline: [
    // From above, head up.
    { arc: [0.5, 0.4, 0.17, 0, 360], ry: 0.27, width: 0.042 },
    { arc: [0.5, 0.76, 0.11, 0, 360], ry: 0.095, width: 0.038 },
    { line: [[0.36, 0.52], [0.64, 0.52]], width: 0.05 },
    { line: [[0.34, 0.4], [0.66, 0.4]], width: 0.05 },
    { line: [[0.37, 0.28], [0.63, 0.28]], width: 0.05 },
    { line: [[0.5, 0.13], [0.5, 0.03]], width: 0.03 },
    ...mirrored(smooth([[0.45, 0.85], [0.42, 0.94], [0.33, 0.97]]), { width: 0.022 }),
    { line: smooth([[0.37, 0.58], [0.2, 0.76], [0.06, 0.76], [0.03, 0.62], [0.16, 0.52], [0.35, 0.5]]), width: 0.034, part: 'left' },
    { line: smooth([[0.34, 0.46], [0.16, 0.44], [0.07, 0.34], [0.14, 0.24], [0.26, 0.28], [0.35, 0.4]]), width: 0.03, part: 'left' },
    { line: smooth([[0.63, 0.58], [0.8, 0.76], [0.94, 0.76], [0.97, 0.62], [0.84, 0.52], [0.65, 0.5]]), width: 0.034, part: 'right' },
    { line: smooth([[0.66, 0.46], [0.84, 0.44], [0.93, 0.34], [0.86, 0.24], [0.74, 0.28], [0.65, 0.4]]), width: 0.03, part: 'right' },
  ],
  motion: [
    { kind: 'pulse', part: 'left', centre: [0.36, 0.5], seconds: 0.5, amount: 0.07 },
    { kind: 'pulse', part: 'right', centre: [0.64, 0.5], seconds: 0.5, amount: 0.07 },
    { kind: 'bob', seconds: 2.6, x: 0.02, y: 0.02 },
  ],
};
