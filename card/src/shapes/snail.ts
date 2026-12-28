import { around, disc } from './draw';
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

/** A spiral from the middle of the shell out to its mouth. */
const SHELL = Array.from({ length: 61 }, (_, i): XY => around([0.42, 0.5], 0.03 + (i / 60) * 0.3, 150 - i * 15.5));

export const snail: Shape = {
  id: 'snail',
  label: 'Snail',
  family: 'home',
  keywords: ['snail', 'snails', 'slug', 'slugs'],
  except: ['snail mail'],
  outline: [
    { line: SHELL, width: 0.042 },
    { line: smooth([[0.21, 0.27], [0.03, 0.13], [0.2, 0.1], [0.5, 0.1], [0.74, 0.12], [0.88, 0.24], [0.95, 0.44], [0.9, 0.54], [0.81, 0.5], [0.74, 0.36]]), width: 0.042 },
    { line: smooth([[0.84, 0.53], [0.8, 0.64], [0.79, 0.76]]), width: 0.028 },
    { line: smooth([[0.92, 0.53], [0.95, 0.63], [0.95, 0.74]]), width: 0.028 },
    { fill: disc(0.79, 0.78, 0.03), weight: 2 },
    { fill: disc(0.95, 0.76, 0.03), weight: 2 },
  ],
  motion: { kind: 'bob', seconds: 5, x: 0.04 },
};
