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

export const caterpillar: Shape = {
  id: 'caterpillar',
  label: 'Caterpillar',
  family: 'home',
  keywords: ['caterpillar', 'caterpillars', 'inchworm', 'inchworms', 'chrysalis'],
  except: ['caterpillar stock', 'caterpillar shares', 'caterpillar inc'],
  outline: [
    // The body, a row of round segments.
    ...([[0.12, 0.34], [0.26, 0.36], [0.41, 0.36], [0.56, 0.35]] as const).flatMap(([x, y], i): Piece[] => {
      const part = i % 2 ? 'even' : 'odd';
      return [
        { arc: [x, y, 0.105, 0, 360], width: 0.036, part },
        { line: [[x - 0.03, y - 0.105], [x - 0.04, 0.16]], width: 0.028, part },
        { line: [[x + 0.03, y - 0.105], [x + 0.04, 0.16]], width: 0.028, part },
      ];
    }),
    // The head.
    { arc: [0.78, 0.5, 0.17, 0, 360], width: 0.042 },
    { fill: disc(0.75, 0.55, 0.028), weight: 2.4 },
    { fill: disc(0.87, 0.55, 0.028), weight: 2.4 },
    { arc: [0.81, 0.47, 0.065, 200, 340], width: 0.024 },
    { line: smooth([[0.72, 0.66], [0.7, 0.76], [0.62, 0.83]]), width: 0.026 },
    { line: smooth([[0.85, 0.66], [0.88, 0.76], [0.95, 0.83]]), width: 0.026 },
    { fill: disc(0.61, 0.84, 0.028), weight: 2 },
    { fill: disc(0.96, 0.84, 0.028), weight: 2 },
    // What it crawls on.
    { line: [[0.02, 0.13], [0.98, 0.13]], width: 0.034 },
  ],
  motion: [
    { kind: 'bob', part: 'even', seconds: 1.4, y: 0.02 },
    { kind: 'bob', part: 'odd', seconds: 1.4, y: -0.02 },
  ],
};
