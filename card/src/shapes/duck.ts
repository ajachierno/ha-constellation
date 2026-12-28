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

export const duck: Shape = {
  id: 'duck',
  label: 'Duck',
  family: 'home',
  keywords: ['duck', 'ducks', 'duckling', 'ducklings', 'rubber duck'],
  except: ['duck tape'],
  outline: [
    { line: smooth([[0.46, 0.55], [0.44, 0.72], [0.52, 0.88], [0.66, 0.91], [0.77, 0.82], [0.79, 0.7], [0.74, 0.58]]), width: 0.042 },
    { line: smooth([[0.46, 0.55], [0.34, 0.5], [0.18, 0.54], [0.03, 0.64]]), width: 0.042 },
    { line: smooth([[0.03, 0.64], [0.05, 0.42], [0.18, 0.24], [0.42, 0.17], [0.68, 0.2], [0.83, 0.34], [0.82, 0.5], [0.74, 0.58]]), width: 0.042 },
    { line: smooth([[0.78, 0.79], [0.88, 0.76], [0.98, 0.73], [0.95, 0.66], [0.79, 0.66]]), width: 0.036 },
    { fill: disc(0.65, 0.77, 0.032), weight: 2.4 },
    { line: smooth([[0.62, 0.43], [0.44, 0.45], [0.24, 0.42], [0.36, 0.3], [0.54, 0.3]], true), width: 0.03 },
    { line: smooth([[0.02, 0.09], [0.14, 0.05], [0.26, 0.09], [0.38, 0.05], [0.5, 0.09], [0.62, 0.05], [0.74, 0.09], [0.86, 0.05], [0.98, 0.09]]), width: 0.028 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.8, degrees: 6 },
    { kind: 'bob', seconds: 2.8, y: 0.02 },
  ],
};
