import { mirrored } from './draw';
import type { Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] => {
  const at = (i: number): XY => points[Math.min(points.length - 1, Math.max(0, i))]!;
  const curve = Array.from({ length: (points.length - 1) * 6 }, (_, k): XY => {
    const [i, t] = [Math.floor(k / 6), (k % 6) / 6];
    const along = (axis: 0 | 1): number => {
      const [a, b, c, d] = [at(i - 1)[axis], at(i)[axis], at(i + 1)[axis], at(i + 2)[axis]];
      return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    };
    return [along(0), along(1)];
  });
  return [...curve, at(points.length - 1)];
};

export const moneyBag: Shape = {
  id: 'money-bag',
  label: 'Money bag',
  family: 'money',
  keywords: ['money bag', 'bag of money', 'net worth', 'fortune', 'wealth', 'wealthy', 'millionaire', 'billionaire', 'inheritance'],
  except: ['fortune cookie', 'fortune cookies', 'wheel of fortune', 'fortune teller'],
  outline: [
    ...mirrored(smooth([[0.4, 0.71], [0.24, 0.56], [0.1, 0.32], [0.14, 0.11], [0.32, 0.05], [0.5, 0.05]]), { width: 0.045 }),
    // The string, and the mouth of the sack above it.
    { line: [[0.35, 0.72], [0.65, 0.72]], width: 0.055, weight: 1.2 },
    ...mirrored(smooth([[0.41, 0.74], [0.36, 0.83], [0.28, 0.93], [0.4, 0.9], [0.5, 0.95]]), { width: 0.04 }),
    // A dollar sign.
    { arc: [0.5, 0.42, 0.1, 25, 270], ry: 0.08, width: 0.044, weight: 1.3 },
    { arc: [0.5, 0.26, 0.1, 90, -155], ry: 0.08, width: 0.044, weight: 1.3 },
    { line: [[0.5, 0.56], [0.5, 0.12]], width: 0.032, weight: 1.2 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 8 },
};
