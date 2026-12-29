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

/** Rows of scales from the top: height, half the row's width and how many. */
const rows = [[0.76, 0.2, 2], [0.65, 0.29, 3], [0.53, 0.33, 4], [0.41, 0.31, 3], [0.29, 0.24, 2], [0.18, 0.12, 1]] as const;
const scales = rows.flatMap(([y, half, count]) =>
  Array.from({ length: count }, (_, i): Piece => {
    const wide = half / count;
    return { arc: [0.5 - half + wide * (2 * i + 1), y, wide, 180, 360], ry: 0.125, width: 0.036 };
  }),
);
const needles = ([[0.12, 0.93], [0.2, 0.99], [0.88, 0.93], [0.8, 0.99]] as const).map(
  (tip): Piece => ({ line: [[0.5, 0.88], tip], width: 0.024 }),
);

export const pineCone: Shape = {
  id: 'pine-cone',
  label: 'Pine cone',
  family: 'home',
  keywords: ['pine cone', 'pine cones', 'pinecone', 'pinecones', 'fir cone', 'fir cones', 'conifer', 'conifers'],
  outline: [
    ...scales,
    { line: smooth([[0.17, 0.53], [0.21, 0.67], [0.3, 0.79], [0.5, 0.86], [0.7, 0.79], [0.79, 0.67], [0.83, 0.53]]), width: 0.04 },
    { line: [[0.5, 0.86], [0.5, 0.99]], width: 0.05 },
    ...needles,
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 8 },
};
