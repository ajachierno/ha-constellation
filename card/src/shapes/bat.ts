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

const WRIST: XY = [0.2, 0.8];
/** The left wing: its upper edge, then the scallops underneath from the tip in. */
const wing = [
  smooth([[0.41, 0.58], [0.32, 0.66], WRIST]),
  smooth([WRIST, [0.08, 0.64], [0.02, 0.38]]),
  smooth([[0.02, 0.38], [0.1, 0.46], [0.17, 0.35]]),
  smooth([[0.17, 0.35], [0.25, 0.42], [0.31, 0.3]]),
  smooth([[0.31, 0.3], [0.36, 0.38], [0.41, 0.38]]),
];
const bones: XY[][] = [[WRIST, [0.17, 0.35]], [WRIST, [0.31, 0.3]]];

export const bat: Shape = {
  id: 'bat',
  label: 'Bat',
  family: 'home',
  keywords: ['bats', 'bat in the attic', 'vampire bat', 'bat house'],
  weak: ['bat'],
  except: ['baseball bat', 'baseball bats'],
  outline: [
    { line: smooth([[0.41, 0.6], [0.4, 0.42], [0.5, 0.24], [0.6, 0.42], [0.59, 0.6]]), width: 0.038 },
    // The head, with its ears.
    { line: [[0.41, 0.6], [0.39, 0.84], [0.46, 0.75], [0.54, 0.75], [0.61, 0.84], [0.59, 0.6]], width: 0.038 },
    { fill: disc(0.46, 0.66, 0.02), weight: 2.6 },
    { fill: disc(0.54, 0.66, 0.02), weight: 2.6 },
    { line: [[0.45, 0.59], [0.47, 0.54], [0.49, 0.59], [0.51, 0.59], [0.53, 0.54], [0.55, 0.59]], width: 0.016 },
    ...wing.map((line): Piece => ({ line, width: 0.04, part: 'left' })),
    ...bones.map((line): Piece => ({ line, width: 0.02, part: 'left' })),
    ...wing.map((line): Piece => ({ line: line.map(([x, y]): XY => [1 - x, y]), width: 0.04, part: 'right' })),
    ...bones.map((line): Piece => ({ line: line.map(([x, y]): XY => [1 - x, y]), width: 0.02, part: 'right' })),
  ],
  motion: [
    { kind: 'flap', part: 'left', hinge: 0.58, seconds: 1.2, degrees: 55 },
    { kind: 'flap', part: 'right', hinge: 0.58, seconds: 1.2, degrees: 55 },
    { kind: 'bob', seconds: 2.4, y: 0.03 },
  ],
};
