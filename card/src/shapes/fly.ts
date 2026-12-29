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

export const houseFly: Shape = {
  id: 'fly',
  label: 'House fly',
  family: 'home',
  keywords: ['house fly', 'house flies', 'housefly', 'houseflies', 'fruit fly', 'fruit flies', 'fly swatter', 'fly trap', 'fly paper', 'flypaper'],
  except: ['venus fly trap', 'venus fly traps'],
  outline: [
    // From above, head up, with its great round eyes.
    { arc: [0.38, 0.84, 0.095, 0, 360], ry: 0.11, width: 0.036 },
    { arc: [0.62, 0.84, 0.095, 0, 360], ry: 0.11, width: 0.036 },
    { fill: disc(0.38, 0.84, 0.05), weight: 1.4 },
    { fill: disc(0.62, 0.84, 0.05), weight: 1.4 },
    { line: [[0.45, 0.76], [0.5, 0.73], [0.55, 0.76]], width: 0.03 },
    { arc: [0.5, 0.59, 0.145, 0, 360], ry: 0.13, width: 0.042 },
    { line: smooth([[0.4, 0.49], [0.38, 0.32], [0.5, 0.17], [0.62, 0.32], [0.6, 0.49]]), width: 0.04 },
    { line: [[0.4, 0.36], [0.6, 0.36]], width: 0.028 },
    { line: [[0.42, 0.26], [0.58, 0.26]], width: 0.028 },
    // The wings, swept back.
    { line: smooth([[0.36, 0.62], [0.2, 0.46], [0.09, 0.22], [0.14, 0.05], [0.28, 0.12], [0.36, 0.32], [0.38, 0.48]]), width: 0.034, part: 'left' },
    { line: smooth([[0.64, 0.62], [0.8, 0.46], [0.91, 0.22], [0.86, 0.05], [0.72, 0.12], [0.64, 0.32], [0.62, 0.48]]), width: 0.034, part: 'right' },
    { line: [[0.34, 0.5], [0.18, 0.18]], width: 0.018, part: 'left' },
    { line: [[0.66, 0.5], [0.82, 0.18]], width: 0.018, part: 'right' },
    ...mirrored([[0.38, 0.68], [0.22, 0.72], [0.16, 0.9]], { width: 0.024 }),
    ...mirrored([[0.35, 0.61], [0.14, 0.61], [0.03, 0.5]], { width: 0.024 }),
  ],
  motion: [
    { kind: 'pulse', part: 'left', centre: [0.38, 0.6], seconds: 0.5, amount: 0.05 },
    { kind: 'pulse', part: 'right', centre: [0.62, 0.6], seconds: 0.5, amount: 0.05 },
    { kind: 'bob', seconds: 2.4, x: 0.02, y: 0.015 },
  ],
};
