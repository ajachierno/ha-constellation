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

export const donkey: Shape = {
  id: 'donkey',
  label: 'Donkey',
  family: 'home',
  keywords: ['donkey', 'donkeys', 'mule', 'mules', 'burro', 'burros'],
  except: ['donkey kong', 'moscow mule', 'moscow mules'],
  outline: [
    // The face, looking left, with a pale muzzle.
    { line: smooth([[0.44, 0.66], [0.34, 0.56], [0.22, 0.4], [0.1, 0.27], [0.08, 0.14], [0.18, 0.08], [0.3, 0.12], [0.38, 0.2], [0.5, 0.26], [0.6, 0.32]]), width: 0.042 },
    { line: smooth([[0.2, 0.38], [0.3, 0.32], [0.35, 0.18]]), width: 0.028 },
    { fill: disc(0.4, 0.49, 0.032), weight: 2.4 },
    { fill: disc(0.145, 0.22, 0.02), weight: 2.4 },
    // Two very long ears.
    { line: smooth([[0.44, 0.66], [0.33, 0.78], [0.29, 0.95], [0.42, 0.88], [0.52, 0.7]]), width: 0.038, part: 'ears' },
    { line: smooth([[0.52, 0.7], [0.55, 0.86], [0.69, 0.98], [0.74, 0.82], [0.65, 0.65]]), width: 0.038, part: 'ears' },
    { line: smooth([[0.59, 0.7], [0.62, 0.79], [0.67, 0.86]]), width: 0.022, part: 'ears' },
    // The neck and its short stiff mane.
    { line: smooth([[0.65, 0.65], [0.76, 0.5], [0.84, 0.3], [0.87, 0.04]]), width: 0.042 },
    { line: smooth([[0.6, 0.32], [0.59, 0.22], [0.53, 0.12], [0.48, 0.04]]), width: 0.042 },
    ...([[0.72, 0.58, 0.8, 0.65], [0.78, 0.46, 0.87, 0.52], [0.83, 0.33, 0.92, 0.38], [0.86, 0.19, 0.95, 0.23]] as const).map(
      ([x, y, toX, toY]): Piece => ({ line: [[x, y], [toX, toY]], width: 0.034 }),
    ),
  ],
  motion: [
    { kind: 'bob', part: 'ears', seconds: 1.6, x: 0.012 },
    { kind: 'rock', seconds: 3, degrees: 6 },
  ],
};
