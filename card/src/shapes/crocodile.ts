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

export const crocodile: Shape = {
  id: 'crocodile',
  label: 'Crocodile',
  family: 'home',
  keywords: ['crocodile', 'crocodiles', 'alligator', 'alligators', 'gator', 'gators'],
  except: ['crocodile tears', 'florida gators', 'gators game', 'alligator clip', 'alligator clips'],
  outline: [
    // The long upper jaw, with its teeth, and the eye on top.
    { line: smooth([[0.02, 0.67], [0.04, 0.74], [0.1, 0.73], [0.22, 0.67], [0.33, 0.65], [0.38, 0.73], [0.46, 0.72], [0.49, 0.64]]), width: 0.036, part: 'jaw' },
    { line: [[0.02, 0.67], [0.07, 0.65], [0.09, 0.57], [0.14, 0.63], [0.17, 0.55], [0.22, 0.6], [0.25, 0.52], [0.3, 0.57], [0.33, 0.5], [0.4, 0.51]], width: 0.026, part: 'jaw' },
    { fill: disc(0.415, 0.675, 0.022), weight: 3, part: 'jaw' },
    // The lower jaw.
    { line: [[0.4, 0.51], [0.31, 0.43], [0.27, 0.49], [0.23, 0.41], [0.18, 0.47], [0.14, 0.39], [0.1, 0.45], [0.04, 0.37]], width: 0.026 },
    { line: smooth([[0.04, 0.37], [0.06, 0.31], [0.2, 0.31], [0.4, 0.3]]), width: 0.036 },
    // The ridged back, down to the tip of the tail.
    { line: [[0.49, 0.64], [0.53, 0.68], [0.56, 0.61], [0.61, 0.65], [0.64, 0.58], [0.69, 0.61], [0.72, 0.53], [0.77, 0.55], [0.8, 0.46], [0.85, 0.47], [0.87, 0.38], [0.98, 0.29]], width: 0.034 },
    { line: smooth([[0.98, 0.29], [0.9, 0.28], [0.8, 0.31]]), width: 0.036 },
    // The short legs and the belly.
    { line: [[0.4, 0.3], [0.35, 0.21], [0.48, 0.21], [0.5, 0.3], [0.68, 0.3], [0.65, 0.21], [0.78, 0.21], [0.8, 0.31]], width: 0.036 },
    { line: smooth([[0.52, 0.45], [0.61, 0.42], [0.7, 0.43]]), width: 0.024 },
  ],
  motion: { kind: 'flap', part: 'jaw', hinge: 0.5, seconds: 2.4, degrees: 24 },
};
