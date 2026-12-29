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

export const scorpion: Shape = {
  id: 'scorpion',
  label: 'Scorpion',
  family: 'home',
  keywords: ['scorpion', 'scorpions', 'scorpion sting'],
  outline: [
    // The body, facing right.
    { line: smooth([[0.18, 0.36], [0.34, 0.45], [0.54, 0.44], [0.68, 0.36], [0.6, 0.25], [0.4, 0.22], [0.22, 0.26]], true), width: 0.042 },
    { line: smooth([[0.34, 0.44], [0.37, 0.34], [0.34, 0.24]]), width: 0.024 },
    { line: smooth([[0.48, 0.44], [0.51, 0.34], [0.48, 0.23]]), width: 0.024 },
    { fill: disc(0.6, 0.36, 0.022), weight: 2.4 },
    // The tail, link by link, arched over its back to the sting.
    { arc: [0.115, 0.4, 0.07, 0, 360], width: 0.034, part: 'tail' },
    { arc: [0.09, 0.55, 0.07, 0, 360], width: 0.034, part: 'tail' },
    { arc: [0.12, 0.7, 0.07, 0, 360], width: 0.034, part: 'tail' },
    { arc: [0.22, 0.82, 0.068, 0, 360], width: 0.034, part: 'tail' },
    { arc: [0.36, 0.87, 0.066, 0, 360], width: 0.034, part: 'tail' },
    { line: smooth([[0.43, 0.88], [0.53, 0.88], [0.58, 0.79], [0.55, 0.65], [0.5, 0.76], [0.43, 0.83]]), width: 0.034, part: 'tail' },
    // The arm and its pincer.
    { line: [[0.66, 0.38], [0.8, 0.34], [0.84, 0.46]], width: 0.036 },
    { line: smooth([[0.84, 0.46], [0.75, 0.56], [0.77, 0.7], [0.86, 0.78], [0.85, 0.63]]), width: 0.036 },
    { line: smooth([[0.84, 0.46], [0.95, 0.52], [0.97, 0.66], [0.93, 0.76], [0.85, 0.63]]), width: 0.036 },
    // The legs.
    { line: [[0.3, 0.24], [0.22, 0.17], [0.16, 0.05]], width: 0.028 },
    { line: [[0.41, 0.22], [0.37, 0.14], [0.34, 0.05]], width: 0.028 },
    { line: [[0.51, 0.23], [0.55, 0.14], [0.55, 0.05]], width: 0.028 },
    { line: [[0.61, 0.26], [0.7, 0.17], [0.74, 0.05]], width: 0.028 },
  ],
  motion: [
    { kind: 'bob', part: 'tail', seconds: 1.8, x: 0.015, y: 0.012 },
    { kind: 'rock', seconds: 3.4, degrees: 4 },
  ],
};
