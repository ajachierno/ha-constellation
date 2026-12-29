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

export const seal: Shape = {
  id: 'seal',
  label: 'Seal',
  family: 'home',
  keywords: ['sea lion', 'sea lions', 'harbor seal', 'harbor seals', 'baby seal', 'baby seals', 'seal pup', 'seal pups', 'walrus', 'grey seal', 'elephant seal', 'elephant seals'],
  outline: [
    // The ball on its nose.
    { arc: [0.2, 0.86, 0.11, 0, 360], width: 0.034, part: 'ball' },
    { line: smooth([[0.11, 0.9], [0.2, 0.86], [0.27, 0.78]]), width: 0.022, part: 'ball' },
    // The head and the back.
    { line: smooth([[0.2, 0.72], [0.3, 0.76], [0.41, 0.74], [0.49, 0.62], [0.58, 0.42], [0.72, 0.26], [0.85, 0.18]]), width: 0.042 },
    { line: smooth([[0.2, 0.72], [0.19, 0.65], [0.27, 0.59], [0.29, 0.46], [0.27, 0.32], [0.3, 0.2]]), width: 0.042 },
    // The front flipper.
    { line: smooth([[0.42, 0.36], [0.38, 0.2], [0.26, 0.09], [0.12, 0.06], [0.18, 0.15], [0.3, 0.2]]), width: 0.036 },
    { line: smooth([[0.33, 0.12], [0.5, 0.08], [0.66, 0.07], [0.8, 0.1]]), width: 0.042 },
    // The tail flippers.
    { line: smooth([[0.85, 0.18], [0.93, 0.29], [0.98, 0.25], [0.92, 0.14]]), width: 0.036 },
    { line: smooth([[0.92, 0.14], [0.98, 0.05], [0.92, 0.03], [0.8, 0.1]]), width: 0.036 },
    { fill: disc(0.32, 0.69, 0.024), weight: 3 },
    { fill: disc(0.2, 0.715, 0.024), weight: 3 },
    { line: [[0.25, 0.645], [0.1, 0.6]], width: 0.016 },
    { line: [[0.26, 0.62], [0.13, 0.54]], width: 0.016 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.8, degrees: 4 },
    { kind: 'bob', part: 'ball', seconds: 1.4, y: 0.02 },
  ],
};
