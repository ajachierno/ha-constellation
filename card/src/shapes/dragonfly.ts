import { disc } from './draw';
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

export const dragonfly: Shape = {
  id: 'dragonfly',
  label: 'Dragonfly',
  family: 'home',
  keywords: ['dragonfly', 'dragonflies', 'damselfly', 'damselflies', 'firefly', 'fireflies'],
  outline: [
    // From above, head up: the head, the chest and the long thin tail.
    { arc: [0.5, 0.88, 0.085, 0, 360], ry: 0.065, width: 0.036 },
    { fill: disc(0.45, 0.9, 0.028), weight: 2 },
    { fill: disc(0.55, 0.9, 0.028), weight: 2 },
    { arc: [0.5, 0.7, 0.075, 0, 360], ry: 0.11, width: 0.038 },
    { line: smooth([[0.47, 0.59], [0.465, 0.35], [0.47, 0.1], [0.5, 0.03], [0.53, 0.1], [0.535, 0.35], [0.53, 0.59]]), width: 0.03 },
    ...[0.48, 0.37, 0.26, 0.15].map((y): Piece => ({ line: [[0.465, y], [0.535, y]], width: 0.022 })),
    // Two pairs of long narrow wings.
    ...([['left', 1], ['right', -1]] as const).flatMap(([part, way]): Piece[] => {
      const at = (points: readonly XY[]) => smooth(points.map(([x, y]): XY => [0.5 - way * x, y]));
      return [
        { line: at([[0.07, 0.75], [0.25, 0.86], [0.42, 0.88], [0.48, 0.81], [0.36, 0.72], [0.08, 0.69]]), width: 0.032, part },
        { line: at([[0.08, 0.68], [0.28, 0.65], [0.44, 0.54], [0.42, 0.45], [0.26, 0.48], [0.07, 0.62]]), width: 0.032, part },
        { line: at([[0.12, 0.74], [0.38, 0.81]]), width: 0.016, part },
        { line: at([[0.12, 0.63], [0.36, 0.55]]), width: 0.016, part },
      ];
    }),
  ],
  motion: [
    { kind: 'pulse', part: 'left', centre: [0.44, 0.7], seconds: 0.6, amount: 0.05 },
    { kind: 'pulse', part: 'right', centre: [0.56, 0.7], seconds: 0.6, amount: 0.05 },
    { kind: 'bob', seconds: 3, x: 0.02, y: 0.02 },
  ],
};
