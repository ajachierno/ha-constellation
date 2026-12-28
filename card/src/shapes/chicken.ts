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

export const chicken: Shape = {
  id: 'chicken',
  label: 'Chicken',
  family: 'home',
  keywords: ['chickens', 'henhouse', 'hen', 'hens', 'rooster', 'roosters'],
  // The singular is as often dinner, and belongs to that shape.
  outline: [
    { line: smooth([[0.78, 0.76], [0.7, 0.83], [0.59, 0.78], [0.54, 0.64], [0.42, 0.54], [0.28, 0.58]]), width: 0.042 },
    // Tail feathers.
    { line: smooth([[0.28, 0.58], [0.24, 0.72], [0.12, 0.82]]), width: 0.042 },
    { line: smooth([[0.12, 0.82], [0.12, 0.72], [0.03, 0.68]]), width: 0.042 },
    { line: smooth([[0.03, 0.68], [0.08, 0.58], [0.04, 0.5], [0.1, 0.36], [0.24, 0.23], [0.44, 0.18], [0.64, 0.23], [0.76, 0.38], [0.79, 0.54], [0.8, 0.66]]), width: 0.042 },
    { line: [[0.78, 0.76], [0.93, 0.7], [0.8, 0.66]], width: 0.036 },
    // Comb and wattle.
    { line: smooth([[0.59, 0.8], [0.55, 0.92], [0.64, 0.9], [0.69, 0.98], [0.74, 0.9], [0.82, 0.91], [0.76, 0.8]]), width: 0.032 },
    { arc: [0.85, 0.57, 0.04, 0, 360], ry: 0.06, width: 0.026 },
    { fill: disc(0.7, 0.72, 0.028), weight: 2.4 },
    { line: smooth([[0.58, 0.44], [0.42, 0.44], [0.24, 0.46], [0.3, 0.33], [0.46, 0.3]], true), width: 0.03, part: 'wing' },
    { line: [[0.4, 0.18], [0.4, 0.04], [0.5, 0.04]], width: 0.028 },
    { line: [[0.55, 0.19], [0.55, 0.04], [0.65, 0.04]], width: 0.028 },
  ],
  motion: [
    { kind: 'flap', part: 'wing', hinge: 0.45, seconds: 1.4, degrees: 45 },
    { kind: 'rock', seconds: 1.8, degrees: 6 },
  ],
};
