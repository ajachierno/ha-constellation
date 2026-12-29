import { disc, rounded } from './draw';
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

/** Turned from upright to a slant, and moved to the middle. */
const slant = (line: readonly XY[]): XY[] =>
  line.map(([x, y]) => [0.5 + (x - y) * Math.SQRT1_2 * -1, 0.5 + (x + y) * Math.SQRT1_2]);

export const trowel: Shape = {
  id: 'trowel',
  label: 'Trowel',
  family: 'tools',
  keywords: ['trowel', 'trowels', 'garden trowel', 'hand trowel', 'potting soil', 'potting mix', 'planting bulbs'],
  outline: [
    // The blade, with a crease down the middle.
    { line: slant(smooth([[0, -0.03], [-0.13, -0.05], [-0.18, -0.16], [-0.15, -0.38], [0, -0.63]])), width: 0.044 },
    { line: slant(smooth([[0, -0.03], [0.13, -0.05], [0.18, -0.16], [0.15, -0.38], [0, -0.63]])), width: 0.044 },
    { line: slant([[0, -0.14], [0, -0.44]]), width: 0.028 },
    // The neck and the grip.
    { line: slant([[0, -0.03], [0, 0.18]]), width: 0.05 },
    { line: slant(rounded(-0.07, 0.18, 0.07, 0.61, 0.055)), width: 0.042 },
    { line: slant([[-0.07, 0.26], [0.07, 0.26]]), width: 0.03 },
    { fill: slant(disc(0, 0.52, 0.02)) },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 10 },
};
