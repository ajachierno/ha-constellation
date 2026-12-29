import { disc, mirrored } from './draw';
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

/** A pointed stripe and its mirror image. */
const stripe = (...points: readonly XY[]): Piece[] => [
  { fill: points, weight: 1.5 },
  { fill: points.map(([x, y]): XY => [1 - x, y]), weight: 1.5 },
];

export const tiger: Shape = {
  id: 'tiger',
  label: 'Tiger',
  family: 'home',
  keywords: ['tiger', 'tigers', 'tigress', 'tiger cub', 'tiger cubs', 'bengal tiger'],
  except: ['tiger woods', 'detroit tigers', 'tigers game', 'tiger king', 'tiger team', 'tiger lily', 'tiger shark'],
  outline: [
    ...mirrored(smooth([[0.5, 0.85], [0.34, 0.83], [0.18, 0.7], [0.1, 0.5], [0.12, 0.3], [0.28, 0.14], [0.5, 0.08]]), { width: 0.042 }),
    { arc: [0.2, 0.82, 0.12, 25, 240], width: 0.042 },
    { arc: [0.8, 0.82, 0.12, -60, 155], width: 0.042 },
    // The stripes, on the forehead and in from the cheeks.
    { fill: [[0.465, 0.84], [0.535, 0.84], [0.5, 0.62]], weight: 1.5 },
    ...stripe([0.35, 0.83], [0.41, 0.82], [0.43, 0.67]),
    ...stripe([0.12, 0.56], [0.11, 0.49], [0.27, 0.49]),
    ...stripe([0.11, 0.41], [0.12, 0.34], [0.27, 0.39]),
    ...stripe([0.15, 0.26], [0.2, 0.2], [0.3, 0.29]),
    { fill: disc(0.35, 0.56, 0.036), weight: 2.4 },
    { fill: disc(0.65, 0.56, 0.036), weight: 2.4 },
    { fill: [[0.42, 0.4], [0.58, 0.4], [0.5, 0.31]], weight: 1.8 },
    { line: smooth([[0.36, 0.25], [0.43, 0.21], [0.5, 0.32], [0.57, 0.21], [0.64, 0.25]]), width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.8, degrees: 6 },
};
