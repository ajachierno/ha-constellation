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

export const beaver: Shape = {
  id: 'beaver',
  label: 'Beaver',
  family: 'home',
  keywords: ['beaver', 'beavers', 'beaver dam', 'beaver dams', 'beaver lodge'],
  except: ['beaver creek', 'beaver falls', 'beaver county', 'eager beaver'],
  outline: [
    // The head, looking left, with a round ear.
    { line: smooth([[0.38, 0.86], [0.24, 0.85], [0.13, 0.75], [0.05, 0.67], [0.07, 0.59], [0.17, 0.56], [0.28, 0.56]]), width: 0.042 },
    { line: smooth([[0.32, 0.86], [0.31, 0.92], [0.37, 0.97], [0.45, 0.94], [0.47, 0.83]]), width: 0.034 },
    { fill: disc(0.24, 0.75, 0.028), weight: 2.4 },
    { fill: disc(0.065, 0.66, 0.028), weight: 2.4 },
    // The two front teeth.
    { line: [[0.09, 0.57], [0.09, 0.46], [0.19, 0.46], [0.19, 0.56]], width: 0.026 },
    { line: [[0.14, 0.56], [0.14, 0.46]], width: 0.018 },
    // The round back and belly.
    { line: smooth([[0.38, 0.86], [0.52, 0.78], [0.64, 0.6], [0.69, 0.4], [0.66, 0.2], [0.58, 0.07]]), width: 0.042 },
    { line: smooth([[0.28, 0.56], [0.26, 0.5], [0.25, 0.43]]), width: 0.042 },
    { line: smooth([[0.24, 0.32], [0.24, 0.23], [0.28, 0.14]]), width: 0.042 },
    { line: smooth([[0.58, 0.07], [0.4, 0.05], [0.18, 0.05], [0.2, 0.12], [0.34, 0.13]]), width: 0.04 },
    // A paw.
    { line: smooth([[0.42, 0.5], [0.32, 0.42], [0.18, 0.4], [0.18, 0.33], [0.32, 0.33], [0.42, 0.36]]), width: 0.032 },
    // The flat tail, scored across.
    { line: smooth([[0.64, 0.17], [0.72, 0.26], [0.84, 0.4], [0.95, 0.42], [0.98, 0.3], [0.9, 0.14], [0.76, 0.06], [0.58, 0.07]]), width: 0.04, part: 'tail' },
    { line: [[0.72, 0.25], [0.86, 0.12]], width: 0.02, part: 'tail' },
    { line: [[0.8, 0.35], [0.95, 0.21]], width: 0.02, part: 'tail' },
    { line: [[0.7, 0.07], [0.96, 0.36]], width: 0.02, part: 'tail' },
    { line: [[0.65, 0.14], [0.89, 0.41]], width: 0.02, part: 'tail' },
  ],
  motion: [
    { kind: 'bob', part: 'tail', seconds: 1.2, y: 0.02 },
    { kind: 'rock', seconds: 3.2, degrees: 4 },
  ],
};
