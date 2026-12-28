import { disc } from './draw';
import type { Shape, XY } from './shape';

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

export const turtle: Shape = {
  id: 'turtle',
  label: 'Turtle',
  family: 'home',
  keywords: ['turtle', 'turtles', 'tortoise', 'tortoises'],
  outline: [
    { arc: [0.44, 0.34, 0.37, 0, 180], ry: 0.42, width: 0.045 },
    { line: [[0.05, 0.34], [0.83, 0.34]], width: 0.045 },
    // The plates of the shell.
    { line: [[0.34, 0.42], [0.27, 0.54], [0.34, 0.66], [0.54, 0.66], [0.61, 0.54], [0.54, 0.42], [0.34, 0.42]], width: 0.026 },
    { line: [[0.27, 0.54], [0.12, 0.54]], width: 0.022 },
    { line: [[0.61, 0.54], [0.76, 0.54]], width: 0.022 },
    { line: smooth([[0.79, 0.46], [0.84, 0.57], [0.93, 0.58], [0.98, 0.49], [0.93, 0.4], [0.82, 0.35]]), width: 0.04, part: 'head' },
    { fill: disc(0.9, 0.51, 0.024), weight: 2.4, part: 'head' },
    { line: smooth([[0.15, 0.33], [0.14, 0.2], [0.22, 0.17], [0.31, 0.2], [0.32, 0.33]]), width: 0.04 },
    { line: smooth([[0.56, 0.33], [0.57, 0.2], [0.66, 0.17], [0.74, 0.2], [0.73, 0.33]]), width: 0.04 },
    { line: [[0.07, 0.34], [0.01, 0.26], [0.13, 0.29]], width: 0.03 },
  ],
  motion: [
    { kind: 'shift', part: 'head', seconds: 3.6, x: -0.04 },
    { kind: 'rock', seconds: 3.2, degrees: 3 },
  ],
};
