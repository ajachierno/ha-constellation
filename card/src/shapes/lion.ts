import { disc, mirrored } from './draw';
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

export const lion: Shape = {
  id: 'lion',
  label: 'Lion',
  family: 'home',
  keywords: ['lion', 'lions', 'lioness', 'lion cub', 'lion cubs'],
  except: ['lions share', 'lion king', 'detroit lions', 'lions game', 'lions play'],
  outline: [
    // The mane: shaggy locks that hang down on both sides.
    ...mirrored([[0.5, 0.91], [0.58, 0.98], [0.64, 0.89], [0.77, 0.92], [0.77, 0.81], [0.91, 0.78], [0.87, 0.67], [0.98, 0.58], [0.89, 0.51], [0.97, 0.37], [0.86, 0.35], [0.89, 0.19], [0.77, 0.21], [0.74, 0.07], [0.63, 0.12], [0.5, 0.02]], { width: 0.042 }),
    { arc: [0.5, 0.47, 0.26, 0, 360], ry: 0.27, width: 0.036 },
    // Round ears against the mane.
    { arc: [0.31, 0.7, 0.075, 10, 235], width: 0.032 },
    { arc: [0.69, 0.7, 0.075, -55, 170], width: 0.032 },
    { fill: disc(0.4, 0.54, 0.032), weight: 2.4 },
    { fill: disc(0.6, 0.54, 0.032), weight: 2.4 },
    { fill: [[0.42, 0.44], [0.58, 0.44], [0.5, 0.35]], weight: 1.8 },
    { line: [[0.5, 0.36], [0.5, 0.3]], width: 0.024 },
    { line: smooth([[0.37, 0.31], [0.43, 0.27], [0.5, 0.3], [0.57, 0.27], [0.63, 0.31]]), width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 6 },
};
