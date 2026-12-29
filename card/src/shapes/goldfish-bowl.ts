import { disc, rounded } from './draw';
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

export const goldfishBowl: Shape = {
  id: 'goldfish-bowl',
  label: 'Goldfish bowl',
  family: 'home',
  keywords: ['goldfish', 'goldfish bowl', 'fishbowl', 'fish bowl', 'fish bowls', 'betta', 'betta fish', 'feed the fish'],
  except: ['goldfish cracker', 'goldfish crackers'],
  outline: [
    // The bowl, with a thick rim.
    { arc: [0.5, 0.45, 0.45, 123, 417], ry: 0.42, width: 0.044 },
    { line: rounded(0.22, 0.8, 0.78, 0.88, 0.035), width: 0.034 },
    // The water, and the gravel at the bottom.
    { line: smooth([[0.1, 0.65], [0.2, 0.67], [0.3, 0.64], [0.4, 0.67], [0.5, 0.64], [0.6, 0.67], [0.7, 0.64], [0.8, 0.67], [0.9, 0.65]]), width: 0.026 },
    { line: smooth([[0.18, 0.16], [0.34, 0.19], [0.5, 0.16], [0.66, 0.19], [0.82, 0.16]]), width: 0.026 },
    // The goldfish.
    { arc: [0.55, 0.42, 0.165, 0, 360], ry: 0.115, width: 0.036, part: 'fish' },
    { line: smooth([[0.4, 0.42], [0.3, 0.55], [0.19, 0.53], [0.25, 0.42], [0.19, 0.3], [0.3, 0.29], [0.4, 0.42]]), width: 0.034, part: 'fish' },
    { line: [[0.47, 0.52], [0.51, 0.59], [0.62, 0.57], [0.62, 0.53]], width: 0.026, part: 'fish' },
    { line: smooth([[0.55, 0.47], [0.58, 0.42], [0.55, 0.37]]), width: 0.022, part: 'fish' },
    { fill: disc(0.65, 0.45, 0.024), weight: 2.4, part: 'fish' },
    { arc: [0.79, 0.48, 0.02, 0, 360], width: 0.016 },
    { arc: [0.82, 0.57, 0.028, 0, 360], width: 0.018 },
  ],
  motion: { kind: 'bob', part: 'fish', seconds: 3.4, x: 0.03, y: 0.015 },
};
