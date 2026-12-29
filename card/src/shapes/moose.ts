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

export const moose: Shape = {
  id: 'moose',
  label: 'Moose',
  family: 'home',
  keywords: ['moose', 'elk', 'caribou', 'bull moose'],
  except: ['caribou coffee', 'moose jaw'],
  outline: [
    // The long face, wide at the muzzle.
    ...mirrored(smooth([[0.5, 0.62], [0.41, 0.6], [0.37, 0.5], [0.39, 0.36], [0.34, 0.22], [0.35, 0.09], [0.5, 0.04]]), { width: 0.042 }),
    // Flat, broad antlers with points along the edge.
    ...mirrored([[0.42, 0.61], [0.32, 0.6], [0.2, 0.53], [0.08, 0.57], [0.03, 0.7], [0.03, 0.88], [0.1, 0.79], [0.13, 0.95], [0.19, 0.81], [0.25, 0.95], [0.28, 0.78], [0.36, 0.87], [0.35, 0.7], [0.42, 0.61]], { width: 0.04 }),
    ...mirrored(smooth([[0.38, 0.5], [0.28, 0.48], [0.2, 0.41], [0.3, 0.39], [0.38, 0.43]]), { width: 0.03 }),
    { fill: disc(0.44, 0.47, 0.026), weight: 2.6 },
    { fill: disc(0.56, 0.47, 0.026), weight: 2.6 },
    { fill: smooth([[0.4, 0.23], [0.44, 0.2], [0.43, 0.15], [0.39, 0.17]], true), weight: 2.4 },
    { fill: smooth([[0.6, 0.23], [0.56, 0.2], [0.57, 0.15], [0.61, 0.17]], true), weight: 2.4 },
    { line: smooth([[0.42, 0.1], [0.5, 0.085], [0.58, 0.1]]), width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 4.6, degrees: 5 },
};
