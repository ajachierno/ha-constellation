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

const HUB: XY = [0.5, 0.55];

export const hamster: Shape = {
  id: 'hamster',
  label: 'Hamster',
  family: 'home',
  keywords: ['hamster', 'hamsters', 'hamster wheel', 'hamster cage', 'gerbil', 'gerbils'],
  outline: [
    // The wheel, with its rungs.
    { arc: [...HUB, 0.43, 0, 360], width: 0.036, part: 'wheel' },
    ...Array.from({ length: 16 }, (_, i): Piece => ({ line: [around(HUB, 0.37, i * 22.5), around(HUB, 0.43, i * 22.5)], width: 0.022, part: 'wheel' })),
    // Its stand.
    { line: [[0.24, 0.17], [0.16, 0.03], [0.84, 0.03], [0.76, 0.17]], width: 0.036 },
    // The hamster, running to the right.
    { line: smooth([[0.27, 0.42], [0.27, 0.57], [0.38, 0.68], [0.52, 0.69], [0.6, 0.71]]), width: 0.04, part: 'hamster' },
    { line: smooth([[0.54, 0.7], [0.51, 0.77], [0.56, 0.83], [0.64, 0.81], [0.66, 0.72]]), width: 0.032, part: 'hamster' },
    { line: smooth([[0.69, 0.71], [0.77, 0.65], [0.81, 0.57], [0.75, 0.48], [0.64, 0.45]]), width: 0.04, part: 'hamster' },
    { line: smooth([[0.27, 0.42], [0.35, 0.35], [0.5, 0.35], [0.64, 0.37], [0.64, 0.45]]), width: 0.04, part: 'hamster' },
    { fill: disc(0.71, 0.63, 0.028), weight: 2.4, part: 'hamster' },
    { fill: disc(0.8, 0.57, 0.02), weight: 2, part: 'hamster' },
    // The full cheek, the feet and the stub of a tail.
    { line: smooth([[0.6, 0.6], [0.57, 0.52], [0.64, 0.45]]), width: 0.026, part: 'hamster' },
    { line: [[0.37, 0.35], [0.33, 0.26], [0.41, 0.25]], width: 0.032, part: 'hamster' },
    { line: [[0.58, 0.36], [0.63, 0.27], [0.69, 0.3]], width: 0.032, part: 'hamster' },
    { line: [[0.27, 0.45], [0.21, 0.48]], width: 0.032, part: 'hamster' },
  ],
  motion: [
    { kind: 'hands', pivot: HUB, turns: { wheel: 5 } },
    { kind: 'bob', part: 'hamster', seconds: 0.7, y: 0.012 },
  ],
};
