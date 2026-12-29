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

const MIDDLE: XY = [0.5, 0.47];
const ARMS = [90, 162, 234, 306, 378];

export const starfish: Shape = {
  id: 'starfish',
  label: 'Starfish',
  family: 'home',
  keywords: ['starfish', 'sea star', 'sea stars', 'tide pool', 'tide pools'],
  outline: [
    // Five blunt arms.
    { line: smooth(ARMS.flatMap((turn) => [around(MIDDLE, 0.22, turn - 36), around(MIDDLE, 0.36, turn - 15), around(MIDDLE, 0.49, turn - 5), around(MIDDLE, 0.49, turn + 5), around(MIDDLE, 0.36, turn + 15)]), true), width: 0.045 },
    // The bumps on its skin.
    { fill: disc(...MIDDLE, 0.028), weight: 2 },
    ...ARMS.flatMap((turn) => [0.13, 0.23, 0.32, 0.4].map((far, i): Piece => ({ fill: disc(...around(MIDDLE, far, turn), 0.024 - i * 0.002), weight: 2 }))),
  ],
  motion: { kind: 'rock', seconds: 3.8, degrees: 9 },
};
