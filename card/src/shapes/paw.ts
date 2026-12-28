import type { Piece, Shape, XY } from './shape';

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

const PAD = smooth([[0.5, 0.52], [0.36, 0.44], [0.24, 0.28], [0.22, 0.14], [0.34, 0.07], [0.5, 0.12], [0.66, 0.07], [0.78, 0.14], [0.76, 0.28], [0.64, 0.44]], true);
/** Middle, half width and half height of each. */
const TOES = [[0.13, 0.54, 0.09, 0.12], [0.36, 0.78, 0.1, 0.14], [0.64, 0.78, 0.1, 0.14], [0.87, 0.54, 0.09, 0.12]] as const;

export const paw: Shape = {
  id: 'paw',
  label: 'Paw print',
  family: 'home',
  keywords: ['paw', 'paws', 'paw print', 'paw prints', 'pet', 'pets', 'the vet', 'veterinarian', 'pet door'],
  outline: [
    { line: PAD, width: 0.042 },
    { fill: PAD, weight: 0.2 },
    ...TOES.flatMap(([x, y, wide, high]): Piece[] => [{ arc: [x, y, wide, 0, 360], ry: high, width: 0.04 }]),
  ],
  motion: { kind: 'pulse', seconds: 2, amount: 0.07 },
};
