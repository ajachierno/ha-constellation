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

export const dragon: Shape = {
  id: 'dragon',
  label: 'Dragon',
  family: 'home',
  keywords: ['dragon', 'dragons'],
  outline: [
    // Snout and brow, a horn, and the back of the neck down to the tail.
    { line: smooth([[0.97, 0.7], [0.93, 0.77], [0.84, 0.78], [0.76, 0.85]]), width: 0.04 },
    { line: [[0.76, 0.85], [0.6, 0.97], [0.67, 0.8]], width: 0.034 },
    { line: smooth([[0.67, 0.8], [0.61, 0.66], [0.6, 0.52], [0.5, 0.42], [0.36, 0.38], [0.25, 0.27], [0.15, 0.25]]), width: 0.04 },
    { line: smooth([[0.97, 0.7], [0.88, 0.67], [0.77, 0.67], [0.74, 0.56], [0.78, 0.42], [0.72, 0.27]]), width: 0.04 },
    // Front leg, belly, hind leg and the underside of the tail.
    { line: [[0.72, 0.27], [0.74, 0.05], [0.62, 0.05], [0.6, 0.2]], width: 0.038 },
    { line: [[0.6, 0.2], [0.46, 0.2]], width: 0.038 },
    { line: [[0.46, 0.2], [0.46, 0.05], [0.34, 0.05], [0.33, 0.19]], width: 0.038 },
    { line: smooth([[0.33, 0.19], [0.24, 0.15], [0.15, 0.17]]), width: 0.038 },
    { line: [[0.15, 0.25], [0.17, 0.35], [0.01, 0.21], [0.17, 0.07], [0.15, 0.17]], width: 0.034 },
    // Spikes down its neck.
    { line: [[0.64, 0.75], [0.53, 0.74], [0.61, 0.66]], width: 0.026 },
    { line: [[0.61, 0.66], [0.51, 0.62], [0.6, 0.55]], width: 0.026 },
    // The wing.
    { line: smooth([[0.5, 0.43], [0.44, 0.64], [0.36, 0.9]]), width: 0.038, part: 'wing' },
    { line: smooth([[0.36, 0.9], [0.18, 0.84], [0.02, 0.66]]), width: 0.038, part: 'wing' },
    { line: smooth([[0.02, 0.66], [0.11, 0.66], [0.15, 0.54]]), width: 0.034, part: 'wing' },
    { line: smooth([[0.15, 0.54], [0.24, 0.58], [0.29, 0.45]]), width: 0.034, part: 'wing' },
    { line: [[0.36, 0.9], [0.15, 0.54]], width: 0.02, part: 'wing' },
    { line: [[0.36, 0.9], [0.29, 0.45]], width: 0.02, part: 'wing' },
    { fill: disc(0.8, 0.75, 0.022), weight: 2.6 },
  ],
  motion: [
    { kind: 'flap', part: 'wing', hinge: 0.44, seconds: 1.8, degrees: 35 },
    { kind: 'bob', seconds: 3.6, y: 0.02 },
  ],
};
