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

export const goat: Shape = {
  id: 'goat',
  label: 'Goat',
  family: 'home',
  keywords: ['goat', 'goats', 'billy goat', 'billy goats', 'mountain goat', 'mountain goats', 'baby goat', 'baby goats'],
  except: ['goat cheese', 'the goat of', 'goat curry'],
  outline: [
    // The face, looking left.
    { line: smooth([[0.44, 0.72], [0.34, 0.62], [0.2, 0.46], [0.1, 0.36], [0.1, 0.28], [0.19, 0.25], [0.32, 0.28], [0.44, 0.34], [0.55, 0.42]]), width: 0.042 },
    // The beard.
    { line: smooth([[0.21, 0.25], [0.21, 0.13], [0.27, 0.02], [0.33, 0.13], [0.37, 0.29]]), width: 0.034 },
    { line: [[0.27, 0.22], [0.275, 0.1]], width: 0.02 },
    // The horns, swept back.
    { line: smooth([[0.44, 0.72], [0.5, 0.88], [0.66, 0.97], [0.84, 0.92], [0.95, 0.77]]), width: 0.04 },
    { line: smooth([[0.95, 0.77], [0.82, 0.83], [0.68, 0.84], [0.59, 0.77], [0.56, 0.68]]), width: 0.04 },
    { line: [[0.5, 0.86], [0.59, 0.78]], width: 0.022 },
    { line: [[0.6, 0.94], [0.66, 0.84]], width: 0.022 },
    { line: [[0.73, 0.96], [0.75, 0.85]], width: 0.022 },
    // The ear, hanging back.
    { line: smooth([[0.56, 0.67], [0.7, 0.68], [0.83, 0.57], [0.69, 0.55], [0.55, 0.58]]), width: 0.036 },
    { line: smooth([[0.66, 0.54], [0.74, 0.4], [0.82, 0.22], [0.87, 0.05]]), width: 0.042 },
    { line: smooth([[0.55, 0.42], [0.54, 0.28], [0.5, 0.15], [0.46, 0.05]]), width: 0.042 },
    { fill: disc(0.4, 0.57, 0.03), weight: 2.4 },
    { fill: disc(0.15, 0.35, 0.018), weight: 2.4 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 7 },
};
