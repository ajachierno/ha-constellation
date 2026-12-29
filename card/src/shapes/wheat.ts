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

/** Pairs of grains up the ear, each with its bristle. */
const grains = [0.38, 0.49, 0.6, 0.71].flatMap((y) =>
  [-1, 1].flatMap((side): Piece[] => [
    { line: blade([0.5, y], [0.5 + side * 0.17, y + 0.15], 0.25), width: 0.032 },
    { line: [[0.5 + side * 0.17, y + 0.15], [0.5 + side * 0.25, y + 0.27]], width: 0.018 },
  ]),
);

export const wheat: Shape = {
  id: 'wheat',
  label: 'Wheat',
  family: 'home',
  keywords: ['wheat', 'whole wheat', 'wheat field', 'wheat fields', 'whole grain', 'whole grains', 'barley', 'buckwheat', 'gluten'],
  outline: [
    { line: [[0.5, 0.02], [0.5, 0.8]], width: 0.036 },
    ...grains,
    { line: blade([0.5, 0.79], [0.5, 0.97], 0.25), width: 0.032 },
    { line: smooth([[0.5, 0.08], [0.62, 0.24], [0.76, 0.28], [0.86, 0.2], [0.74, 0.2], [0.62, 0.14], [0.5, 0.08]]), width: 0.028 },
    { line: smooth([[0.5, 0.14], [0.38, 0.28], [0.26, 0.32], [0.16, 0.24], [0.28, 0.24], [0.38, 0.19], [0.5, 0.14]]), width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3.8, degrees: 8 },
};
