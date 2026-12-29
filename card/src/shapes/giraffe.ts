import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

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

export const giraffe: Shape = {
  id: 'giraffe',
  label: 'Giraffe',
  family: 'home',
  keywords: ['giraffe', 'giraffes', 'zoo', 'zoos', 'safari park', 'african safari'],
  outline: [
    // The head, high on the left.
    { line: smooth([[0.35, 0.88], [0.27, 0.91], [0.18, 0.86], [0.08, 0.81], [0.09, 0.76], [0.18, 0.76], [0.27, 0.78]]), width: 0.036 },
    { line: [[0.27, 0.9], [0.27, 0.98]], width: 0.032 },
    { line: [[0.33, 0.89], [0.35, 0.97]], width: 0.032 },
    { line: smooth([[0.36, 0.87], [0.45, 0.91], [0.45, 0.85], [0.37, 0.83]]), width: 0.026 },
    // The long neck and the back, then the chest.
    { line: smooth([[0.35, 0.88], [0.41, 0.72], [0.49, 0.54], [0.62, 0.48], [0.78, 0.45], [0.84, 0.36], [0.85, 0.2], [0.85, 0.04]]), width: 0.038 },
    { line: smooth([[0.27, 0.78], [0.31, 0.62], [0.35, 0.46], [0.41, 0.32], [0.42, 0.18], [0.42, 0.04]]), width: 0.038 },
    { line: [[0.42, 0.04], [0.5, 0.04], [0.51, 0.27], [0.74, 0.27], [0.77, 0.04], [0.85, 0.04]], width: 0.036 },
    { line: smooth([[0.82, 0.42], [0.91, 0.36], [0.92, 0.24]]), width: 0.024, part: 'tail' },
    { fill: disc(0.23, 0.845, 0.018), weight: 3 },
    // The patches.
    ...([[0.35, 0.74, 0.026], [0.38, 0.62, 0.03], [0.44, 0.5, 0.034], [0.48, 0.38, 0.036], [0.58, 0.41, 0.034], [0.6, 0.33, 0.026], [0.69, 0.39, 0.034], [0.77, 0.34, 0.03]] as const).map(
      ([x, y, r]): Piece => ({ fill: [[x - r, y], [x - r * 0.3, y + r], [x + r, y + r * 0.6], [x + r * 0.8, y - r * 0.7], [x - r * 0.4, y - r]], weight: 1.4 }),
    ),
  ],
  motion: { kind: 'rock', seconds: 4.4, degrees: 4 },
};
