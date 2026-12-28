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

export const mouse: Shape = {
  id: 'mouse',
  label: 'Mouse',
  family: 'home',
  keywords: ['mice', 'mouse trap', 'mouse traps', 'mousetrap', 'field mouse', 'rodent', 'rodents'],
  // By itself it is as often the computer's.
  weak: ['mouse'],
  outline: [
    { line: smooth([[0.97, 0.28], [0.86, 0.42], [0.74, 0.52]]), width: 0.042 },
    { line: smooth([[0.52, 0.58], [0.36, 0.57], [0.23, 0.45], [0.2, 0.28], [0.27, 0.17]]), width: 0.042 },
    { line: smooth([[0.27, 0.17], [0.6, 0.16], [0.86, 0.18], [0.97, 0.28]]), width: 0.042 },
    { arc: [0.62, 0.62, 0.135, 0, 360], width: 0.042 },
    { arc: [0.62, 0.62, 0.07, 0, 360], width: 0.02 },
    { fill: disc(0.8, 0.37, 0.028), weight: 2.4 },
    { fill: disc(0.96, 0.28, 0.026), weight: 2.4 },
    { line: [[0.85, 0.27], [0.72, 0.31]], width: 0.016 },
    { line: [[0.85, 0.24], [0.72, 0.22]], width: 0.016 },
    { line: smooth([[0.44, 0.17], [0.38, 0.28], [0.44, 0.38], [0.54, 0.36]]), width: 0.026 },
    { line: smooth([[0.21, 0.24], [0.09, 0.24], [0.03, 0.38], [0.12, 0.52], [0.1, 0.68], [0.03, 0.76]]), width: 0.032 },
  ],
  motion: [
    { kind: 'bob', seconds: 1.8, x: 0.025 },
    { kind: 'rock', seconds: 1.8, degrees: 3 },
  ],
};
