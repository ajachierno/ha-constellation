import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((end, i) => {
    const [before, start, after] = [points[i - 1] ?? points[i]!, points[i]!, points[i + 2] ?? end];
    return Array.from({ length: 7 }, (_, k): XY => {
      const t = k / 6;
      const along = (axis: 0 | 1): number => {
        const [a, b, c, d] = [before[axis], start[axis], end[axis], after[axis]];
        return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      };
      return [along(0), along(1)];
    }).slice(i ? 1 : 0);
  });

/** A lily pad: a flat round leaf with a notch, `at` degrees round. */
const pad = (x: number, y: number, r: number, at: number): Piece[] => {
  const edge = (degrees: number): XY => {
    const [ex, ey] = around([0, 0], r, degrees);
    return [x + ex, y + ey * 0.45];
  };
  return [
    { arc: [x, y, r, at + 22, at + 338], ry: r * 0.45, width: 0.032 },
    { line: [edge(at + 22), [x, y], edge(at - 22)], width: 0.028 },
  ];
};
/** A bulrush: a stem and its brown head. */
const rush = (foot: XY, top: XY): Piece[] => [
  { line: [foot, top], width: 0.026, part: 'rushes' },
  { line: [[top[0], top[1] - 0.21], [top[0], top[1] - 0.05]], width: 0.075, weight: 1.6, part: 'rushes' },
];

export const pond: Shape = {
  id: 'pond',
  label: 'Pond',
  family: 'home',
  keywords: ['pond', 'ponds', 'koi pond', 'duck pond', 'garden pond', 'lily pad', 'lily pads', 'cattails', 'bulrushes'],
  except: ['across the pond'],
  outline: [
    { arc: [0.5, 0.28, 0.47, 0, 360], ry: 0.24, width: 0.046 },
    ...pad(0.34, 0.28, 0.17, 40),
    ...pad(0.68, 0.2, 0.13, 130),
    { line: smooth([[0.55, 0.37], [0.62, 0.39], [0.69, 0.36], [0.76, 0.38], [0.83, 0.35]]), width: 0.026 },
    { line: smooth([[0.4, 0.13], [0.46, 0.14], [0.52, 0.12]]), width: 0.026 },
    ...rush([0.74, 0.49], [0.74, 0.97]),
    ...rush([0.86, 0.44], [0.86, 0.84]),
    { line: smooth([[0.7, 0.5], [0.66, 0.66], [0.56, 0.78]]), width: 0.03, part: 'rushes' },
    { line: smooth([[0.8, 0.47], [0.81, 0.62], [0.79, 0.74]]), width: 0.03, part: 'rushes' },
  ],
  motion: { kind: 'bob', part: 'rushes', seconds: 3.4, x: 0.012 },
};
