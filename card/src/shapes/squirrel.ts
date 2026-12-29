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

export const squirrel: Shape = {
  id: 'squirrel',
  label: 'Squirrel',
  family: 'home',
  keywords: ['squirrel', 'squirrels', 'chipmunk', 'chipmunks'],
  except: ['squirrel away', 'squirreled away', 'alvin and the chipmunks'],
  outline: [
    // The head and the back.
    { line: smooth([[0.27, 0.57], [0.17, 0.57], [0.11, 0.64], [0.19, 0.75], [0.27, 0.78]]), width: 0.036 },
    { line: [[0.27, 0.78], [0.31, 0.92], [0.37, 0.76]], width: 0.034 },
    { line: smooth([[0.37, 0.76], [0.42, 0.64], [0.52, 0.5], [0.58, 0.32], [0.55, 0.14]]), width: 0.038 },
    // The chest, the haunch and the foot.
    { line: smooth([[0.27, 0.57], [0.25, 0.42], [0.27, 0.28], [0.32, 0.14]]), width: 0.036 },
    { line: smooth([[0.38, 0.32], [0.49, 0.32], [0.53, 0.2], [0.46, 0.12]]), width: 0.028 },
    { line: smooth([[0.55, 0.14], [0.5, 0.06], [0.34, 0.05], [0.18, 0.06], [0.22, 0.12], [0.32, 0.14]]), width: 0.036 },
    // The bushy tail, curled over at the top.
    { line: smooth([[0.54, 0.09], [0.74, 0.06], [0.91, 0.2], [0.89, 0.44], [0.95, 0.68], [0.86, 0.91], [0.66, 0.94], [0.56, 0.82], [0.62, 0.71], [0.72, 0.75]]), width: 0.042 },
    { line: smooth([[0.72, 0.75], [0.76, 0.64], [0.69, 0.5], [0.67, 0.34], [0.58, 0.24]]), width: 0.036 },
    // The paw, and the acorn it holds.
    { line: smooth([[0.35, 0.47], [0.27, 0.4], [0.19, 0.4]]), width: 0.03 },
    { line: smooth([[0.07, 0.44], [0.08, 0.34], [0.13, 0.29], [0.18, 0.34], [0.19, 0.44]]), width: 0.024, part: 'acorn' },
    { line: smooth([[0.04, 0.43], [0.22, 0.43], [0.19, 0.49], [0.13, 0.51], [0.07, 0.49], [0.04, 0.43]]), width: 0.024, part: 'acorn' },
    { line: [[0.13, 0.51], [0.14, 0.555]], width: 0.022, part: 'acorn' },
    { fill: disc(0.24, 0.67, 0.022), weight: 3 },
  ],
  motion: [
    { kind: 'rock', seconds: 3, degrees: 4 },
    { kind: 'bob', part: 'acorn', seconds: 0.8, y: 0.012 },
  ],
};
