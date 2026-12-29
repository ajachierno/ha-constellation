import { disc } from './draw';
import type { Shape, XY } from './shape';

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

export const wheelbarrow: Shape = {
  id: 'wheelbarrow',
  label: 'Wheelbarrow',
  family: 'tools',
  keywords: ['wheelbarrow', 'wheelbarrows', 'wheel barrow', 'mulch', 'mulching', 'bag of mulch', 'bags of mulch', 'topsoil', 'load of dirt'],
  outline: [
    { line: [[0.08, 0.72], [0.31, 0.33], [0.64, 0.41], [0.82, 0.72], [0.08, 0.72]], width: 0.046 },
    // What it carries.
    { line: smooth([[0.17, 0.73], [0.29, 0.86], [0.45, 0.93], [0.62, 0.86], [0.73, 0.73]]), width: 0.036 },
    { fill: disc(0.38, 0.81, 0.02) },
    { fill: disc(0.52, 0.83, 0.02) },
    // The wheel, the shaft to the grip, and the leg.
    { arc: [0.19, 0.18, 0.15, 0, 360], width: 0.046 },
    { fill: disc(0.19, 0.18, 0.035) },
    { line: [[0.19, 0.18], [0.36, 0.28], [0.68, 0.36], [0.97, 0.56]], width: 0.042 },
    { line: [[0.9, 0.51], [0.97, 0.56]], width: 0.07 },
    { line: [[0.52, 0.32], [0.6, 0.05], [0.7, 0.05]], width: 0.04 },
    { line: [[0.72, 0.38], [0.6, 0.05]], width: 0.034 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.2, degrees: 4 },
    { kind: 'bob', seconds: 4.4, x: 0.02 },
  ],
};
