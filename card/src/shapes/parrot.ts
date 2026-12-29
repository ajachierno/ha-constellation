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

export const parrot: Shape = {
  id: 'parrot',
  label: 'Parrot',
  family: 'home',
  keywords: ['parrot', 'macaw', 'macaws', 'parakeets', 'cockatoo', 'cockatoos', 'cockatiel', 'cockatiels', 'budgie', 'budgies', 'parrots', 'talking bird'],
  outline: [
    // The head, the back and the long tail.
    { line: smooth([[0.27, 0.82], [0.33, 0.93], [0.46, 0.97], [0.59, 0.89], [0.65, 0.72], [0.71, 0.54], [0.75, 0.36], [0.82, 0.18], [0.87, 0.03]]), width: 0.042 },
    { line: smooth([[0.87, 0.03], [0.76, 0.07], [0.66, 0.17], [0.59, 0.3]]), width: 0.038 },
    { line: smooth([[0.32, 0.66], [0.3, 0.53], [0.35, 0.39], [0.46, 0.31], [0.59, 0.3]]), width: 0.042 },
    // The hooked beak.
    { line: smooth([[0.27, 0.82], [0.17, 0.82], [0.1, 0.73], [0.11, 0.59], [0.17, 0.67], [0.29, 0.7]]), width: 0.038 },
    { line: smooth([[0.18, 0.66], [0.23, 0.6], [0.32, 0.64]]), width: 0.03 },
    { line: smooth([[0.27, 0.82], [0.31, 0.76], [0.29, 0.7], [0.32, 0.66]]), width: 0.026 },
    { arc: [0.42, 0.81, 0.055, 0, 360], width: 0.02 },
    { fill: disc(0.42, 0.81, 0.024), weight: 3 },
    // The folded wing.
    { line: smooth([[0.6, 0.67], [0.48, 0.66], [0.43, 0.54], [0.5, 0.41], [0.63, 0.31], [0.74, 0.2]]), width: 0.034 },
    { line: smooth([[0.52, 0.53], [0.6, 0.45], [0.69, 0.39]]), width: 0.024 },
    // The perch, and the feet on it.
    { line: [[0.12, 0.2], [0.63, 0.2]], width: 0.04 },
    { line: [[0.42, 0.33], [0.4, 0.22]], width: 0.03 },
    { line: [[0.51, 0.3], [0.5, 0.22]], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 6 },
};
