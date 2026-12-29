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

const drops = ([[0.04, 0.5, 'one'], [0.12, 0.46, 'two'], [0.05, 0.36, 'three'], [0.13, 0.31, 'one'], [0.06, 0.21, 'two']] as const).map(
  ([x, y, part]): Piece => ({ line: [[x, y], [x, y - 0.055]], width: 0.034, part }),
);

export const wateringCan: Shape = {
  id: 'watering-can',
  label: 'Watering can',
  family: 'home',
  keywords: ['watering can', 'watering cans', 'water the flowers', 'water your plants', 'water my plants', 'watering the plants', 'needs watering', 'need watering', 'watering schedule'],
  outline: [
    // The body, a little wider at the foot.
    { line: [[0.42, 0.58], [0.38, 0.1], [0.78, 0.1], [0.74, 0.58], [0.42, 0.58]], width: 0.044 },
    { line: [[0.39, 0.2], [0.77, 0.2]], width: 0.026 },
    // The spout and its rose.
    { line: [[0.39, 0.22], [0.27, 0.36], [0.17, 0.63]], width: 0.036 },
    { line: [[0.41, 0.4], [0.33, 0.47], [0.24, 0.66]], width: 0.036 },
    { line: [[0.17, 0.63], [0.05, 0.63], [0.2, 0.78], [0.24, 0.66]], width: 0.036 },
    // The handles, over the top and at the back.
    { arc: [0.58, 0.58, 0.15, 0, 180], ry: 0.24, width: 0.04 },
    { line: smooth([[0.745, 0.52], [0.9, 0.52], [0.96, 0.38], [0.89, 0.24], [0.77, 0.17]]), width: 0.04 },
    ...drops,
  ],
  motion: { kind: 'fall', parts: ['one', 'two', 'three'], seconds: 1.8, distance: 0.09 },
};
