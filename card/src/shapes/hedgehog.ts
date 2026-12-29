import { around, disc } from './draw';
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

/** Points standing out all over the back, from the brow to the tail. */
const SPINES = Array.from({ length: 21 }, (_, i): XY => {
  const [x, y] = around([0, 0], i % 2 ? 0.43 : 0.32, 130 - i * 6.8);
  return [0.545 + x, 0.32 + y * 1.13];
});

export const hedgehog: Shape = {
  id: 'hedgehog',
  label: 'Hedgehog',
  family: 'home',
  keywords: ['hedgehog', 'hedgehogs', 'porcupine', 'porcupines'],
  except: ['sonic the hedgehog'],
  outline: [
    // The coat of spines.
    { line: SPINES, width: 0.036 },
    // The pointed face.
    { line: smooth([[0.31, 0.6], [0.24, 0.48], [0.14, 0.38], [0.04, 0.32], [0.05, 0.25], [0.18, 0.22], [0.32, 0.21]]), width: 0.04 },
    { line: smooth([[0.31, 0.6], [0.36, 0.48], [0.33, 0.34], [0.36, 0.22]]), width: 0.03 },
    { line: [[0.32, 0.21], [0.9, 0.21]], width: 0.038 },
    ...[0.34, 0.72].map((x): Piece => ({ line: smooth([[x, 0.2], [x + 0.01, 0.13], [x + 0.13, 0.13], [x + 0.14, 0.2]]), width: 0.032 })),
    { fill: disc(0.2, 0.36, 0.022), weight: 3 },
    { fill: disc(0.045, 0.3, 0.032), weight: 2.4 },
    // Spines on the side.
    ...([[0.46, 0.36], [0.6, 0.34], [0.74, 0.34], [0.46, 0.53], [0.6, 0.52], [0.73, 0.49]] as const).map(
      ([x, y]): Piece => ({ line: [[x, y], [x + 0.055, y + 0.075]], width: 0.026 }),
    ),
  ],
  motion: { kind: 'bob', seconds: 2.6, x: 0.025 },
};
