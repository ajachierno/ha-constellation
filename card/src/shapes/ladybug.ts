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

export const ladybug: Shape = {
  id: 'ladybug',
  label: 'Ladybug',
  family: 'home',
  keywords: ['ladybug', 'ladybugs', 'ladybird', 'ladybirds', 'beetle', 'beetles'],
  outline: [
    { arc: [0.5, 0.4, 0.33, 0, 360], ry: 0.36, width: 0.044 },
    { arc: [0.5, 0.72, 0.16, 8, 172], ry: 0.14, width: 0.042 },
    { line: smooth([[0.27, 0.66], [0.5, 0.59], [0.73, 0.66]]), width: 0.034 },
    { line: [[0.5, 0.59], [0.5, 0.05]], width: 0.032 },
    ...([[0.34, 0.48, 0.05], [0.37, 0.28, 0.055], [0.66, 0.48, 0.05], [0.63, 0.28, 0.055]] as const).map(
      ([x, y, radius]): Piece => ({ fill: disc(x, y, radius), weight: 1.2 }),
    ),
    ...mirrored(smooth([[0.44, 0.85], [0.4, 0.94], [0.31, 0.97]]), { width: 0.024 }),
    ...mirrored([[0.21, 0.56], [0.09, 0.62], [0.05, 0.72]], { width: 0.032 }),
    ...mirrored([[0.17, 0.4], [0.03, 0.4]], { width: 0.032 }),
    ...mirrored([[0.21, 0.23], [0.09, 0.18], [0.05, 0.08]], { width: 0.032 }),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 9 },
};
