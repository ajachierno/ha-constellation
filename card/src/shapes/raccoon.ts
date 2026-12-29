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

const MASK = smooth([[0.44, 0.45], [0.37, 0.54], [0.25, 0.53], [0.12, 0.41], [0.25, 0.34], [0.38, 0.35]], true);

export const raccoon: Shape = {
  id: 'raccoon',
  label: 'Raccoon',
  family: 'home',
  keywords: ['raccoon', 'raccoons', 'racoon', 'racoons', 'trash panda', 'trash pandas'],
  outline: [
    // A wide face with pointed cheeks and a small snout.
    ...mirrored(smooth([[0.5, 0.78], [0.38, 0.77], [0.28, 0.72]]), { width: 0.042 }),
    ...mirrored(smooth([[0.28, 0.72], [0.24, 0.87], [0.12, 0.9], [0.09, 0.76], [0.13, 0.6]]), { width: 0.042 }),
    ...mirrored([[0.13, 0.6], [0.03, 0.38], [0.14, 0.37], [0.13, 0.27], [0.27, 0.25], [0.41, 0.11], [0.5, 0.09]], { width: 0.042 }),
    // The mask.
    { fill: MASK, weight: 0.8 },
    { fill: MASK.map(([x, y]): XY => [1 - x, y]), weight: 0.8 },
    { fill: disc(0.34, 0.45, 0.028), weight: 6 },
    { fill: disc(0.66, 0.45, 0.028), weight: 6 },
    // The brow, and the dark line down the forehead.
    ...mirrored(smooth([[0.15, 0.51], [0.27, 0.62], [0.4, 0.6], [0.46, 0.48]]), { width: 0.022 }),
    { line: [[0.5, 0.77], [0.5, 0.6]], width: 0.04 },
    { fill: smooth([[0.43, 0.24], [0.5, 0.26], [0.57, 0.24], [0.5, 0.17]], true), weight: 2.2 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 7 },
};
