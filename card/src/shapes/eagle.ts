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

export const eagle: Shape = {
  id: 'eagle',
  label: 'Eagle',
  family: 'home',
  keywords: ['eagle', 'bald eagle', 'bald eagles', 'golden eagle', 'golden eagles', 'hawk', 'falcon', 'osprey', 'bird of prey', 'birds of prey'],
  except: ['eagle scout', 'legal eagle', 'falcon 9', 'falcon nine', 'falcon heavy', 'tony hawk'],
  outline: [
    // The crown and the back of the neck.
    { line: smooth([[0.62, 0.86], [0.47, 0.92], [0.29, 0.85], [0.17, 0.67], [0.11, 0.42], [0.05, 0.2]]), width: 0.042 },
    // The hooked beak.
    { line: smooth([[0.62, 0.86], [0.78, 0.84], [0.91, 0.73], [0.95, 0.57], [0.9, 0.42]]), width: 0.042 },
    { line: smooth([[0.9, 0.42], [0.84, 0.54], [0.74, 0.59], [0.56, 0.58]]), width: 0.042 },
    { line: smooth([[0.62, 0.86], [0.61, 0.76], [0.66, 0.68], [0.64, 0.59]]), width: 0.026 },
    { line: smooth([[0.58, 0.57], [0.6, 0.44], [0.67, 0.32], [0.76, 0.2]]), width: 0.042 },
    // The heavy brow over the eye.
    { line: [[0.34, 0.79], [0.57, 0.7]], width: 0.046 },
    { fill: disc(0.48, 0.665, 0.034), weight: 2.4 },
    // The ragged edge of the white head.
    { line: [[0.05, 0.2], [0.17, 0.27], [0.2, 0.12], [0.32, 0.23], [0.39, 0.07], [0.48, 0.23], [0.6, 0.12], [0.62, 0.27], [0.76, 0.2]], width: 0.034 },
    { line: [[0.25, 0.5], [0.31, 0.38]], width: 0.026 },
    { line: [[0.42, 0.48], [0.46, 0.36]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 6 },
};
