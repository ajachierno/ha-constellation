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

export const owl: Shape = {
  id: 'owl',
  label: 'Owl',
  family: 'home',
  keywords: ['owl', 'owls'],
  outline: [
    { line: smooth([[0.18, 0.95], [0.32, 0.86], [0.5, 0.83], [0.68, 0.86], [0.82, 0.95]]), width: 0.042 },
    { line: smooth([[0.18, 0.95], [0.16, 0.7], [0.16, 0.44], [0.28, 0.2], [0.5, 0.12], [0.72, 0.2], [0.84, 0.44], [0.84, 0.7], [0.82, 0.95]]), width: 0.042 },
    { arc: [0.35, 0.66, 0.14, 0, 360], width: 0.034 },
    { arc: [0.65, 0.66, 0.14, 0, 360], width: 0.034 },
    { fill: disc(0.35, 0.66, 0.052), weight: 1.8 },
    { fill: disc(0.65, 0.66, 0.052), weight: 1.8 },
    { fill: [[0.45, 0.57], [0.55, 0.57], [0.5, 0.45]], weight: 1.8 },
    ...mirrored(smooth([[0.17, 0.48], [0.29, 0.42], [0.32, 0.3], [0.29, 0.2]]), { width: 0.028 }),
    // Feathers on its front.
    ...([[0.42, 0.37], [0.58, 0.37], [0.5, 0.29], [0.42, 0.21], [0.58, 0.21]] as const).map(
      ([x, y]): Piece => ({ line: [[x - 0.035, y + 0.025], [x, y], [x + 0.035, y + 0.025]], width: 0.02 }),
    ),
    { line: [[0.05, 0.08], [0.95, 0.08]], width: 0.04 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 26 },
};
