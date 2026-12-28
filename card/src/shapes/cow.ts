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

export const cow: Shape = {
  id: 'cow',
  label: 'Cow',
  family: 'home',
  keywords: ['cow', 'cows', 'cattle', 'calf', 'dairy farm'],
  outline: [
    { line: smooth([[0.27, 0.36], [0.3, 0.52], [0.3, 0.7], [0.4, 0.82], [0.6, 0.82], [0.7, 0.7], [0.7, 0.52], [0.73, 0.36]]), width: 0.042 },
    { arc: [0.5, 0.23, 0.28, 0, 360], ry: 0.18, width: 0.042 },
    { fill: disc(0.4, 0.24, 0.036), weight: 2 },
    { fill: disc(0.6, 0.24, 0.036), weight: 2 },
    { fill: disc(0.4, 0.56, 0.034), weight: 2.4 },
    { fill: disc(0.6, 0.56, 0.034), weight: 2.4 },
    // Horns, then ears.
    ...mirrored(smooth([[0.33, 0.77], [0.2, 0.82], [0.18, 0.97]]), { width: 0.034 }),
    ...mirrored(smooth([[0.18, 0.97], [0.27, 0.89], [0.4, 0.83]]), { width: 0.034 }),
    ...mirrored(smooth([[0.3, 0.7], [0.16, 0.72], [0.03, 0.62], [0.13, 0.53], [0.29, 0.57]]), { width: 0.038 }),
    // A patch round one eye.
    { line: smooth([[0.52, 0.82], [0.52, 0.62], [0.55, 0.47], [0.7, 0.45]]), width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 7 },
};
