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

const sparkles = ([[0.92, 0.72, 0.06], [0.2, 0.92, 0.055]] as const).flatMap(([x, y, size], i): Piece[] => [
  { line: [[x - size, y], [x + size, y]], width: 0.02, part: `sparkle${i + 1}` },
  { line: [[x, y - size], [x, y + size]], width: 0.02, part: `sparkle${i + 1}` },
]);

export const unicorn: Shape = {
  id: 'unicorn',
  label: 'Unicorn',
  family: 'home',
  keywords: ['unicorn', 'unicorns'],
  outline: [
    { line: smooth([[0.48, 0.74], [0.58, 0.68], [0.7, 0.52], [0.83, 0.38], [0.89, 0.27], [0.84, 0.17], [0.73, 0.17], [0.65, 0.25], [0.54, 0.31], [0.43, 0.38]]), width: 0.042 },
    { line: smooth([[0.43, 0.38], [0.43, 0.26], [0.5, 0.14], [0.57, 0.04]]), width: 0.042 },
    { line: [[0.48, 0.74], [0.44, 0.89], [0.36, 0.76]], width: 0.036 },
    // The horn, with its turns.
    { line: [[0.52, 0.74], [0.82, 0.98], [0.62, 0.65]], width: 0.034 },
    { line: [[0.6, 0.805], [0.67, 0.72]], width: 0.02 },
    { line: [[0.67, 0.86], [0.72, 0.8]], width: 0.02 },
    // A curling mane.
    { line: smooth([[0.36, 0.76], [0.22, 0.76], [0.17, 0.65], [0.08, 0.58], [0.12, 0.45], [0.04, 0.34], [0.11, 0.22], [0.08, 0.05]]), width: 0.042 },
    { line: smooth([[0.42, 0.72], [0.31, 0.65], [0.32, 0.54], [0.22, 0.46], [0.27, 0.34], [0.19, 0.24], [0.22, 0.12]]), width: 0.028 },
    { fill: disc(0.56, 0.55, 0.032), weight: 2.4 },
    { fill: disc(0.81, 0.28, 0.02), weight: 2.4 },
    ...sparkles,
  ],
  motion: [
    { kind: 'rock', seconds: 3.2, degrees: 7 },
    { kind: 'signal', parts: ['sparkle1', 'sparkle2'], seconds: 1.8, low: 0.2 },
  ],
};
