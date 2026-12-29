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

export const deer: Shape = {
  id: 'deer',
  label: 'Deer',
  family: 'home',
  keywords: ['deer', 'fawn', 'antlers', 'antler', 'whitetail', 'venison', 'deer season', 'stag'],
  except: ['stag party', 'stag do', 'stag night'],
  outline: [
    ...mirrored(smooth([[0.5, 0.58], [0.4, 0.57], [0.32, 0.49], [0.35, 0.34], [0.4, 0.2], [0.41, 0.09], [0.5, 0.04]]), { width: 0.04 }),
    // Ears like leaves.
    ...mirrored(smooth([[0.35, 0.54], [0.24, 0.6], [0.08, 0.57], [0.17, 0.47], [0.32, 0.46]]), { width: 0.034 }),
    // Branching antlers.
    ...mirrored(smooth([[0.42, 0.58], [0.38, 0.68], [0.23, 0.74], [0.15, 0.84], [0.18, 0.97]]), { width: 0.04 }),
    ...mirrored(smooth([[0.35, 0.7], [0.39, 0.78], [0.38, 0.87]]), { width: 0.036 }),
    ...mirrored(smooth([[0.23, 0.74], [0.27, 0.83], [0.27, 0.93]]), { width: 0.036 }),
    ...mirrored(smooth([[0.16, 0.81], [0.09, 0.83], [0.05, 0.9]]), { width: 0.034 }),
    { fill: disc(0.4, 0.42, 0.03), weight: 2.6 },
    { fill: disc(0.6, 0.42, 0.03), weight: 2.6 },
    { fill: smooth([[0.43, 0.15], [0.5, 0.17], [0.57, 0.15], [0.5, 0.07]], true), weight: 2.2 },
  ],
  motion: { kind: 'rock', seconds: 4, degrees: 5 },
};
