import { disc } from './draw';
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

export const swan: Shape = {
  id: 'swan',
  label: 'Swan',
  family: 'home',
  keywords: ['swan', 'swans', 'cygnet', 'cygnets'],
  except: ['swan song', 'swan lake', 'swan dive'],
  outline: [
    // The head and the back of the long neck.
    { line: smooth([[0.17, 0.84], [0.2, 0.94], [0.32, 0.96], [0.42, 0.87], [0.42, 0.71], [0.35, 0.56], [0.36, 0.43]]), width: 0.042 },
    // The front of the neck, the breast and the belly.
    { line: smooth([[0.23, 0.79], [0.31, 0.75], [0.29, 0.62], [0.18, 0.48], [0.14, 0.33], [0.24, 0.19], [0.48, 0.15], [0.74, 0.18], [0.89, 0.33], [0.97, 0.55]]), width: 0.042 },
    { line: [[0.17, 0.86], [0.03, 0.74], [0.23, 0.79]], width: 0.036 },
    { fill: disc(0.26, 0.875, 0.022), weight: 2.4 },
    // The raised wing.
    { line: smooth([[0.36, 0.43], [0.47, 0.57], [0.64, 0.66], [0.84, 0.65], [0.97, 0.55]]), width: 0.042 },
    { line: smooth([[0.4, 0.38], [0.54, 0.33], [0.74, 0.36], [0.9, 0.46]]), width: 0.03 },
    { line: smooth([[0.52, 0.48], [0.68, 0.51], [0.86, 0.55]]), width: 0.026 },
    { line: smooth([[0.03, 0.07], [0.15, 0.03], [0.27, 0.07], [0.39, 0.03], [0.51, 0.07], [0.63, 0.03], [0.75, 0.07], [0.87, 0.03], [0.97, 0.07]]), width: 0.026 },
  ],
  motion: [
    { kind: 'rock', seconds: 3.4, degrees: 4 },
    { kind: 'bob', seconds: 3.4, y: 0.02 },
  ],
};
