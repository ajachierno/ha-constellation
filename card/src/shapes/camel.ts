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

export const camel: Shape = {
  id: 'camel',
  label: 'Camel',
  family: 'home',
  keywords: ['camel', 'camels', 'dromedary', 'camel ride'],
  except: ['camel case', 'camels back', 'camel back', 'camel toe'],
  outline: [
    // The head, the dip of the neck and the two humps.
    { line: smooth([[0.04, 0.72], [0.07, 0.79], [0.16, 0.83], [0.23, 0.78], [0.24, 0.65], [0.29, 0.55], [0.36, 0.6], [0.42, 0.82], [0.5, 0.82], [0.55, 0.63], [0.62, 0.63], [0.68, 0.82], [0.76, 0.81], [0.83, 0.6], [0.9, 0.46], [0.89, 0.34]]), width: 0.04 },
    { line: smooth([[0.04, 0.72], [0.09, 0.68], [0.15, 0.67], [0.15, 0.52], [0.21, 0.4], [0.31, 0.36]]), width: 0.04 },
    // The near legs and the belly.
    { line: [[0.31, 0.36], [0.32, 0.22], [0.3, 0.07], [0.39, 0.07], [0.4, 0.22], [0.42, 0.35]], width: 0.036 },
    { line: smooth([[0.42, 0.35], [0.58, 0.32], [0.74, 0.35]]), width: 0.036 },
    { line: [[0.74, 0.35], [0.79, 0.22], [0.76, 0.07], [0.85, 0.07], [0.87, 0.22], [0.89, 0.34]], width: 0.036 },
    // The far legs.
    { line: [[0.49, 0.33], [0.48, 0.2], [0.49, 0.1]], width: 0.028 },
    { line: [[0.67, 0.33], [0.7, 0.2], [0.67, 0.1]], width: 0.028 },
    { line: smooth([[0.9, 0.46], [0.96, 0.38], [0.95, 0.26]]), width: 0.024 },
    { line: [[0.2, 0.81], [0.25, 0.88], [0.25, 0.77]], width: 0.026 },
    { fill: disc(0.145, 0.765, 0.018), weight: 3 },
  ],
  motion: { kind: 'rock', seconds: 3.8, degrees: 4 },
};
