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

export const frog: Shape = {
  id: 'frog',
  label: 'Frog',
  family: 'home',
  keywords: ['frog', 'frogs', 'toad', 'toads', 'tadpole', 'tadpoles'],
  outline: [
    // The head, open where the eyes stand on it.
    { arc: [0.5, 0.42, 0.45, 137, 403], ry: 0.32, width: 0.044 },
    { arc: [0.5, 0.42, 0.45, 73, 107], ry: 0.32, width: 0.044 },
    { arc: [0.25, 0.75, 0.14, 0, 360], width: 0.04 },
    { arc: [0.75, 0.75, 0.14, 0, 360], width: 0.04 },
    { fill: disc(0.26, 0.75, 0.056), weight: 1.8 },
    { fill: disc(0.74, 0.75, 0.056), weight: 1.8 },
    { line: smooth([[0.17, 0.42], [0.31, 0.29], [0.5, 0.25], [0.69, 0.29], [0.83, 0.42]]), width: 0.036 },
    { fill: disc(0.46, 0.5, 0.016), weight: 2.4 },
    { fill: disc(0.54, 0.5, 0.016), weight: 2.4 },
  ],
  motion: { kind: 'bob', seconds: 1.6, y: 0.035 },
};
