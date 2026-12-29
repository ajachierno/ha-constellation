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

export const octopus: Shape = {
  id: 'octopus',
  label: 'Octopus',
  family: 'home',
  keywords: ['octopus', 'octopuses', 'octopi', 'tentacle', 'tentacles', 'calamari'],
  outline: [
    { line: smooth([[0.29, 0.44], [0.25, 0.54], [0.2, 0.7], [0.28, 0.88], [0.5, 0.96], [0.72, 0.88], [0.8, 0.7], [0.75, 0.54], [0.71, 0.44]]), width: 0.042 },
    // Eight arms, each curled at its end.
    ...mirrored(smooth([[0.29, 0.44], [0.2, 0.37], [0.09, 0.38], [0.04, 0.47], [0.09, 0.53], [0.13, 0.48]]), { width: 0.044 }),
    ...mirrored(smooth([[0.35, 0.41], [0.28, 0.27], [0.16, 0.21], [0.06, 0.24], [0.06, 0.31], [0.12, 0.31]]), { width: 0.044 }),
    ...mirrored(smooth([[0.41, 0.39], [0.38, 0.22], [0.29, 0.09], [0.18, 0.06], [0.14, 0.12], [0.2, 0.15]]), { width: 0.044 }),
    ...mirrored(smooth([[0.47, 0.38], [0.47, 0.22], [0.44, 0.09], [0.37, 0.04], [0.33, 0.07]]), { width: 0.044 }),
    { fill: disc(0.4, 0.62, 0.042), weight: 2 },
    { fill: disc(0.6, 0.62, 0.042), weight: 2 },
    { line: smooth([[0.43, 0.51], [0.5, 0.48], [0.57, 0.51]]), width: 0.026 },
  ],
  motion: [
    { kind: 'sway', seconds: 4, degrees: 18 },
    { kind: 'bob', seconds: 3, y: 0.02 },
  ],
};
