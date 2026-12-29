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

export const crab: Shape = {
  id: 'crab',
  label: 'Crab',
  family: 'home',
  keywords: ['crab', 'crabs', 'crab cakes', 'crab legs', 'hermit crab', 'crab meat', 'soft shell crab'],
  except: ['crab apple', 'crab apples', 'crab grass'],
  outline: [
    { line: smooth([[0.5, 0.58], [0.7, 0.55], [0.8, 0.42], [0.7, 0.26], [0.5, 0.21], [0.3, 0.26], [0.2, 0.42], [0.3, 0.55]], true), width: 0.044 },
    // The claws, held up and open.
    ...mirrored(smooth([[0.25, 0.51], [0.15, 0.55], [0.14, 0.65]]), { width: 0.044 }),
    ...mirrored(smooth([[0.14, 0.65], [0.04, 0.72], [0.05, 0.87], [0.17, 0.93]]), { width: 0.04 }),
    ...mirrored([[0.17, 0.93], [0.14, 0.78], [0.29, 0.86]], { width: 0.036 }),
    ...mirrored(smooth([[0.29, 0.86], [0.29, 0.73], [0.23, 0.66], [0.14, 0.65]]), { width: 0.04 }),
    // Three legs a side.
    ...mirrored([[0.2, 0.4], [0.09, 0.4], [0.03, 0.29]], { width: 0.036 }),
    ...mirrored([[0.22, 0.33], [0.12, 0.29], [0.08, 0.17]], { width: 0.036 }),
    ...mirrored([[0.29, 0.26], [0.2, 0.19], [0.19, 0.08]], { width: 0.036 }),
    // Eyes on stalks.
    ...mirrored([[0.42, 0.57], [0.4, 0.67]], { width: 0.028 }),
    { fill: disc(0.4, 0.7, 0.036), weight: 2.2 },
    { fill: disc(0.6, 0.7, 0.036), weight: 2.2 },
    { line: smooth([[0.41, 0.37], [0.5, 0.33], [0.59, 0.37]]), width: 0.028 },
  ],
  motion: { kind: 'bob', seconds: 1.8, x: 0.03 },
};
