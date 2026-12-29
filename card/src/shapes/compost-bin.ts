import { disc, rounded } from './draw';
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
/** A pointed blade from `a` to `b` and back, `half` its length wide to each side. */
const blade = ([ax, ay]: XY, [bx, by]: XY, half: number): XY[] =>
  Array.from({ length: 21 }, (_, i): XY => {
    const t = i <= 10 ? i / 10 : 2 - i / 10;
    const off = half * Math.sin(Math.PI * t) * (i <= 10 ? 1 : -1);
    return [ax + (bx - ax) * t - (by - ay) * off, ay + (by - ay) * t + (bx - ax) * off];
  });

export const compostBin: Shape = {
  id: 'compost-bin',
  label: 'Compost bin',
  family: 'home',
  keywords: ['compost', 'compost bin', 'compost bins', 'composting', 'compost pile', 'compost heap', 'food scraps', 'kitchen scraps', 'yard waste', 'garden waste'],
  outline: [
    // Boards with gaps for the air, between two posts.
    ...[0.09, 0.23, 0.37].map((y): Piece => ({ line: rounded(0.14, y, 0.86, y + 0.09, 0.015), width: 0.03 })),
    { line: [[0.1, 0.03], [0.1, 0.56]], width: 0.06 },
    { line: [[0.9, 0.03], [0.9, 0.56]], width: 0.06 },
    // The heap: a leaf and an apple core on top.
    { line: smooth([[0.13, 0.52], [0.24, 0.6], [0.36, 0.63], [0.5, 0.7], [0.64, 0.66], [0.77, 0.6], [0.87, 0.52]]), width: 0.04 },
    { line: blade([0.36, 0.64], [0.16, 0.92], 0.25), width: 0.032 },
    { line: [[0.36, 0.64], [0.23, 0.82]], width: 0.022 },
    { line: smooth([[0.56, 0.93], [0.61, 0.89], [0.63, 0.82], [0.6, 0.75], [0.55, 0.7]]), width: 0.03 },
    { line: smooth([[0.82, 0.9], [0.76, 0.87], [0.73, 0.81], [0.75, 0.73], [0.79, 0.67]]), width: 0.03 },
    { line: smooth([[0.56, 0.93], [0.63, 0.95], [0.69, 0.91], [0.76, 0.94], [0.82, 0.9]]), width: 0.03 },
    { line: [[0.69, 0.91], [0.71, 0.99]], width: 0.026 },
    { fill: disc(0.68, 0.81, 0.02) },
  ],
  motion: { kind: 'sway', seconds: 5.4, degrees: 26 },
};
