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

export const cat: Shape = {
  id: 'cat',
  label: 'Cat',
  family: 'home',
  keywords: ['cat', 'cats', 'kitten', 'kittens', 'kitty', 'litter box', 'cat food'],
  except: ['cat 5', 'cat 6'],
  outline: [
    { arc: [0.5, 0.46, 0.35, 160, 380], ry: 0.36, width: 0.042 },
    { line: [[0.171, 0.583], [0.15, 0.95], [0.38, 0.79], [0.62, 0.79], [0.85, 0.95], [0.829, 0.583]], width: 0.042 },
    ...mirrored([[0.22, 0.72], [0.215, 0.84], [0.29, 0.79]], { width: 0.02 }),
    // Eyes with upright pupils.
    ...mirrored(smooth([[0.27, 0.53], [0.35, 0.6], [0.43, 0.52], [0.35, 0.47]], true), { width: 0.022 }),
    { fill: [[0.35, 0.59], [0.375, 0.535], [0.35, 0.48], [0.325, 0.535]], weight: 2.4 },
    { fill: [[0.65, 0.59], [0.675, 0.535], [0.65, 0.48], [0.625, 0.535]], weight: 2.4 },
    { fill: [[0.45, 0.4], [0.55, 0.4], [0.5, 0.34]], weight: 2 },
    { line: smooth([[0.38, 0.27], [0.44, 0.24], [0.5, 0.33], [0.56, 0.24], [0.62, 0.27]]), width: 0.024 },
    ...mirrored([[0.29, 0.38], [0.02, 0.44]], { width: 0.018 }),
    ...mirrored([[0.29, 0.32], [0.04, 0.26]], { width: 0.018 }),
  ],
  motion: { kind: 'rock', seconds: 4.4, degrees: 7 },
};
