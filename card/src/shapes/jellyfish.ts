import {  } from './draw';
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

/** A wavy arm hanging from the bell down to `end`. */
const trail = (x: number, end: number): XY[] =>
  Array.from({ length: 25 }, (_, i): XY => [x + 0.035 * Math.sin((i / 24) * Math.PI * 3.5), 0.49 - ((0.49 - end) * i) / 24]);

export const jellyfish: Shape = {
  id: 'jellyfish',
  label: 'Jellyfish',
  family: 'home',
  keywords: ['jellyfish', 'jelly fish', 'jellyfish sting', 'jellyfish stings', 'man of war'],
  outline: [
    // The bell and its frilled edge.
    { line: smooth([[0.12, 0.56], [0.15, 0.76], [0.3, 0.92], [0.5, 0.97], [0.7, 0.92], [0.85, 0.76], [0.88, 0.56]]), width: 0.044, part: 'bell' },
    { line: smooth([[0.12, 0.56], [0.185, 0.51], [0.25, 0.57], [0.315, 0.51], [0.375, 0.57], [0.44, 0.51], [0.5, 0.57], [0.56, 0.51], [0.625, 0.57], [0.685, 0.51], [0.75, 0.57], [0.815, 0.51], [0.88, 0.56]]), width: 0.036, part: 'bell' },
    { line: smooth([[0.28, 0.72], [0.35, 0.82], [0.46, 0.87]]), width: 0.026, part: 'bell' },
    // Trailing arms.
    ...([[0.2, 0.16], [0.35, 0.05], [0.5, 0.1], [0.65, 0.05], [0.8, 0.16]] as const).map(
      ([x, end], i): Piece => ({ line: trail(x, end), width: i % 2 ? 0.038 : 0.028 }),
    ),
  ],
  motion: [
    { kind: 'bob', seconds: 3.2, y: 0.03 },
    { kind: 'pulse', part: 'bell', centre: [0.5, 0.58], seconds: 1.6, amount: 0.06 },
  ],
};
