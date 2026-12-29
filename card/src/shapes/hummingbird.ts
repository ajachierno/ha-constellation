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

export const hummingbird: Shape = {
  id: 'hummingbird',
  label: 'Hummingbird',
  family: 'home',
  keywords: ['hummingbird', 'hummingbirds', 'humming bird', 'humming birds'],
  outline: [
    // The needle of a beak.
    { line: [[0.71, 0.66], [0.98, 0.76]], width: 0.026 },
    { line: smooth([[0.71, 0.69], [0.65, 0.76], [0.55, 0.75], [0.48, 0.66], [0.38, 0.56], [0.28, 0.4], [0.19, 0.24]]), width: 0.04 },
    { line: smooth([[0.71, 0.63], [0.67, 0.52], [0.62, 0.38], [0.48, 0.27], [0.3, 0.24]]), width: 0.04 },
    { fill: disc(0.62, 0.68, 0.024), weight: 2.4 },
    // The tail.
    { line: [[0.19, 0.24], [0.06, 0.05], [0.17, 0.1], [0.23, 0.03], [0.3, 0.24]], width: 0.034 },
    { line: smooth([[0.53, 0.62], [0.58, 0.55], [0.67, 0.53]]), width: 0.024 },
    // The wings, thrown up and back.
    { line: smooth([[0.41, 0.57], [0.22, 0.63], [0.02, 0.82], [0.2, 0.78], [0.36, 0.71], [0.48, 0.65]]), width: 0.036, part: 'wing' },
    { line: smooth([[0.48, 0.68], [0.4, 0.82], [0.4, 0.98], [0.51, 0.89], [0.56, 0.76]]), width: 0.032, part: 'wing' },
  ],
  motion: [
    { kind: 'flap', part: 'wing', hinge: 0.62, seconds: 0.6, degrees: 50 },
    { kind: 'bob', seconds: 2.8, x: 0.015, y: 0.025 },
  ],
};
