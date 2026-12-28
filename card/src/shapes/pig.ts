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

export const pig: Shape = {
  id: 'pig',
  label: 'Pig',
  family: 'home',
  keywords: ['pig', 'pigs', 'piglet', 'piglets'],
  except: ['guinea pig', 'guinea pigs'],
  outline: [
    { arc: [0.5, 0.45, 0.4, 0, 360], ry: 0.39, width: 0.044 },
    // Ears that fold over, tips down.
    ...mirrored(smooth([[0.42, 0.84], [0.28, 0.93], [0.1, 0.9]]), { width: 0.042 }),
    ...mirrored(smooth([[0.1, 0.9], [0.09, 0.74], [0.17, 0.59]]), { width: 0.042 }),
    ...mirrored(smooth([[0.17, 0.59], [0.32, 0.69], [0.42, 0.84]]), { width: 0.036 }),
    { arc: [0.5, 0.4, 0.17, 0, 360], ry: 0.125, width: 0.04 },
    { fill: smooth([[0.44, 0.45], [0.465, 0.4], [0.44, 0.35], [0.415, 0.4]], true), weight: 2.4 },
    { fill: smooth([[0.56, 0.45], [0.585, 0.4], [0.56, 0.35], [0.535, 0.4]], true), weight: 2.4 },
    { fill: disc(0.32, 0.58, 0.034), weight: 2.4 },
    { fill: disc(0.68, 0.58, 0.034), weight: 2.4 },
    { line: smooth([[0.38, 0.22], [0.5, 0.175], [0.62, 0.22]]), width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 8 },
};
