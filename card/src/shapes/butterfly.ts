import { mirrored } from './draw';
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

export const butterfly: Shape = {
  id: 'butterfly',
  label: 'Butterfly',
  family: 'home',
  keywords: ['butterfly', 'butterflies', 'moth', 'moths'],
  outline: [
    { arc: [0.5, 0.48, 0.035, 0, 360], ry: 0.24, width: 0.03 },
    ...mirrored(smooth([[0.49, 0.72], [0.45, 0.86], [0.36, 0.95]]), { width: 0.022 }),
    // The upper wings, then the lower ones.
    ...mirrored(smooth([[0.46, 0.6], [0.3, 0.82], [0.1, 0.88], [0.03, 0.74], [0.09, 0.56], [0.26, 0.48], [0.46, 0.5]]), { width: 0.042 }),
    ...mirrored(smooth([[0.46, 0.48], [0.28, 0.46], [0.14, 0.34], [0.16, 0.16], [0.28, 0.08], [0.4, 0.2], [0.47, 0.38]]), { width: 0.042 }),
    { arc: [0.18, 0.7, 0.06, 0, 360], width: 0.024 },
    { arc: [0.82, 0.7, 0.06, 0, 360], width: 0.024 },
    { arc: [0.28, 0.26, 0.045, 0, 360], width: 0.024 },
    { arc: [0.72, 0.26, 0.045, 0, 360], width: 0.024 },
  ],
  motion: [
    { kind: 'sway', seconds: 1.8, degrees: 50 },
    { kind: 'bob', seconds: 3.6, y: 0.03 },
  ],
};
