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

export const lizard: Shape = {
  id: 'lizard',
  label: 'Lizard',
  family: 'home',
  keywords: ['lizard', 'lizards', 'gecko', 'geckos', 'iguana', 'iguanas', 'chameleon', 'chameleons', 'bearded dragon', 'bearded dragons'],
  except: ['lounge lizard'],
  outline: [
    // From above, head at the top: one side of the body, then the other, to the tip of the tail.
    { line: smooth([[0.42, 0.8], [0.38, 0.88], [0.44, 0.96], [0.52, 0.98], [0.6, 0.93], [0.59, 0.84], [0.54, 0.77]]), width: 0.04 },
    { line: smooth([[0.42, 0.8], [0.36, 0.66], [0.38, 0.5], [0.46, 0.38], [0.54, 0.26], [0.52, 0.14], [0.4, 0.09], [0.26, 0.13], [0.2, 0.2]]), width: 0.04 },
    { line: smooth([[0.54, 0.77], [0.58, 0.64], [0.6, 0.48], [0.64, 0.34], [0.64, 0.18], [0.54, 0.05], [0.38, 0.02], [0.24, 0.07], [0.2, 0.2]]), width: 0.04 },
    { fill: disc(0.43, 0.88, 0.02), weight: 2.4 },
    { fill: disc(0.55, 0.88, 0.02), weight: 2.4 },
    // The legs, each with splayed toes.
    ...([
      [[0.38, 0.71], [0.21, 0.66], [0.17, 0.82]],
      [[0.57, 0.69], [0.75, 0.66], [0.8, 0.82]],
      [[0.41, 0.45], [0.23, 0.48], [0.17, 0.33]],
      [[0.62, 0.42], [0.8, 0.47], [0.86, 0.32]],
    ] as const).flatMap(([hip, knee, foot]): Piece[] => {
      const way = foot[1] > knee[1] ? 1 : -1;
      return [
        { line: [hip, knee, foot], width: 0.034 },
        ...[-0.08, 0, 0.08].map((x): Piece => ({ line: [foot, [foot[0] + x, foot[1] + way * (x ? 0.05 : 0.085)]], width: 0.022 })),
      ];
    }),
    // The markings down its back.
    ...([[0.48, 0.7], [0.48, 0.59], [0.51, 0.48], [0.56, 0.37]] as const).map(([x, y]): Piece => ({ fill: disc(x, y, 0.024), weight: 1.8 })),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 7 },
};
