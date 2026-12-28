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

export const horse: Shape = {
  id: 'horse',
  label: 'Horse',
  family: 'home',
  keywords: ['horse', 'horses', 'pony', 'ponies', 'horseback', 'horse riding'],
  outline: [
    // The face, from the ear down to the chin.
    { line: smooth([[0.5, 0.83], [0.4, 0.75], [0.29, 0.58], [0.16, 0.42], [0.1, 0.3], [0.15, 0.2], [0.26, 0.2], [0.34, 0.28], [0.46, 0.35], [0.57, 0.42]]), width: 0.042 },
    { line: smooth([[0.57, 0.42], [0.57, 0.3], [0.5, 0.17], [0.42, 0.05]]), width: 0.042 },
    { line: [[0.5, 0.83], [0.52, 0.97], [0.62, 0.85]], width: 0.038 },
    { line: smooth([[0.62, 0.85], [0.76, 0.74], [0.86, 0.54], [0.9, 0.3], [0.9, 0.05]]), width: 0.042 },
    // The mane.
    ...([[[0.6, 0.83], [0.62, 0.72], [0.57, 0.62]], [[0.71, 0.77], [0.73, 0.64], [0.66, 0.53]], [[0.8, 0.65], [0.81, 0.5], [0.73, 0.39]], [[0.87, 0.48], [0.86, 0.34], [0.77, 0.23]]] as const).map(
      (lock): Piece => ({ line: smooth(lock), width: 0.028 }),
    ),
    { fill: disc(0.42, 0.62, 0.032), weight: 2.4 },
    { fill: disc(0.18, 0.31, 0.02), weight: 2.4 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 8 },
};
