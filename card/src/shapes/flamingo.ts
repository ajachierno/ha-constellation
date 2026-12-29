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

export const flamingo: Shape = {
  id: 'flamingo',
  label: 'Flamingo',
  family: 'home',
  keywords: ['flamingo', 'flamingos', 'flamingoes', 'pink flamingo', 'pink flamingos'],
  except: ['flamingo hotel', 'flamingo las vegas'],
  outline: [
    // The neck, in an S up to the head.
    { line: smooth([[0.4, 0.52], [0.24, 0.52], [0.18, 0.63], [0.28, 0.73], [0.4, 0.8], [0.41, 0.91], [0.31, 0.96], [0.21, 0.9]]), width: 0.05 },
    // The bent beak.
    { line: smooth([[0.21, 0.92], [0.11, 0.87], [0.08, 0.75], [0.14, 0.78], [0.23, 0.84]]), width: 0.036 },
    { fill: disc(0.31, 0.9, 0.018), weight: 2.4 },
    { line: smooth([[0.4, 0.52], [0.5, 0.64], [0.68, 0.64], [0.84, 0.54], [0.95, 0.42], [0.76, 0.4], [0.58, 0.38], [0.45, 0.42]], true), width: 0.042 },
    { line: smooth([[0.52, 0.54], [0.62, 0.47], [0.79, 0.48]]), width: 0.028 },
    // It stands on one leg, the other tucked up.
    { line: [[0.57, 0.38], [0.57, 0.05], [0.44, 0.05]], width: 0.03 },
    { line: [[0.66, 0.39], [0.8, 0.25], [0.59, 0.21]], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 5 },
};
