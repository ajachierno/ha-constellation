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

/** The cap's edge, and how high its dome is at `x`. */
const BRIM = 0.58;
const dome = (x: number) => BRIM + 0.24 * Math.sqrt(Math.max(0, 1 - ((x - 0.5) / 0.36) ** 2));
const hatch = [-1, 1].flatMap((side) =>
  [-0.2, -0.06, 0.08, 0.22].map((off): Piece => {
    const [low, high] = [0.5 + side * off, 0.5 + side * (off + 0.12)];
    return { line: [[low, BRIM], [high, dome(high) - 0.01]], width: 0.022 };
  }),
);

export const acorn: Shape = {
  id: 'acorn',
  label: 'Acorn',
  family: 'home',
  keywords: ['acorn', 'acorns', 'oak tree', 'oak trees', 'mighty oak'],
  except: ['acorn squash'],
  outline: [
    { arc: [0.5, BRIM, 0.36, 0, 180], ry: 0.24, width: 0.044 },
    { line: [[0.14, BRIM], [0.18, 0.53], [0.82, 0.53], [0.86, BRIM], [0.14, BRIM]], width: 0.036 },
    ...hatch,
    { line: smooth([[0.5, 0.83], [0.52, 0.91], [0.59, 0.97]]), width: 0.055 },
    // The nut, down to its point.
    { line: smooth([[0.21, 0.53], [0.23, 0.33], [0.36, 0.15], [0.5, 0.03], [0.64, 0.15], [0.77, 0.33], [0.79, 0.53]]), width: 0.046 },
    { line: smooth([[0.33, 0.44], [0.35, 0.32], [0.42, 0.22]]), width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 10 },
};
