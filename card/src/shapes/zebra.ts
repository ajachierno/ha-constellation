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

export const zebra: Shape = {
  id: 'zebra',
  label: 'Zebra',
  family: 'home',
  keywords: ['zebra', 'zebras', 'zebra stripes'],
  except: ['zebra crossings', 'zebra finch', 'zebra finches'],
  outline: [
    { line: smooth([[0.48, 0.82], [0.38, 0.74], [0.27, 0.58], [0.14, 0.42], [0.08, 0.3], [0.13, 0.2], [0.24, 0.2], [0.32, 0.28], [0.44, 0.34], [0.54, 0.41]]), width: 0.04 },
    { line: smooth([[0.54, 0.41], [0.54, 0.28], [0.48, 0.15], [0.42, 0.04]]), width: 0.04 },
    { line: [[0.48, 0.82], [0.47, 0.97], [0.58, 0.84]], width: 0.036 },
    { line: smooth([[0.58, 0.84], [0.72, 0.71], [0.8, 0.52], [0.84, 0.3], [0.84, 0.04]]), width: 0.036 },
    // The mane stands up like a brush.
    { line: [[0.58, 0.84], [0.62, 0.93], [0.68, 0.84], [0.76, 0.85], [0.77, 0.75], [0.86, 0.73], [0.84, 0.62], [0.93, 0.58], [0.89, 0.47], [0.97, 0.42], [0.91, 0.32], [0.98, 0.25], [0.91, 0.17], [0.97, 0.08]], width: 0.03 },
    // The stripes on the neck and the face.
    ...([[[0.68, 0.74], [0.6, 0.68], [0.55, 0.57]], [[0.77, 0.6], [0.68, 0.55], [0.6, 0.45]], [[0.81, 0.45], [0.71, 0.41], [0.6, 0.33]], [[0.83, 0.3], [0.71, 0.27], [0.58, 0.21]], [[0.83, 0.15], [0.7, 0.13], [0.54, 0.09]], [[0.29, 0.6], [0.37, 0.55], [0.4, 0.45]], [[0.21, 0.5], [0.28, 0.45], [0.3, 0.36]], [[0.4, 0.75], [0.46, 0.7], [0.5, 0.58]]] as const).map(
      (stripe): Piece => ({ line: smooth(stripe), width: 0.042 }),
    ),
    { fill: disc(0.4, 0.63, 0.028), weight: 2.6 },
    { fill: disc(0.16, 0.31, 0.02), weight: 2.4 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 7 },
};
