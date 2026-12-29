import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Seen from the platform's end: the front of a train coming out of a round tunnel. */
export const subway: Shape = {
  id: 'subway',
  label: 'Subway train',
  family: 'travel',
  keywords: ['subway', 'subways', 'subway train', 'subway trains', 'subway station', 'subway stations', 'subway line', 'subway car', 'metro station', 'metro line', 'underground train', 'tube station'],
  outline: [
    { line: [[0.06, 0.04], [0.06, 0.5]], width: 0.045 },
    { arc: [0.5, 0.5, 0.44, 180, 0], width: 0.045 },
    { line: [[0.94, 0.5], [0.94, 0.04]], width: 0.045 },
    { line: rounded(0.22, 0.2, 0.78, 0.8, 0.12), width: 0.045, part: 'train' },
    { line: [[0.4, 0.21], [0.4, 0.66], [0.6, 0.66], [0.6, 0.21]], width: 0.024, part: 'train' },
    { line: rounded(0.445, 0.44, 0.555, 0.61, 0.02), width: 0.02, part: 'train' },
    { line: rounded(0.275, 0.44, 0.355, 0.64, 0.02), width: 0.022, part: 'train' },
    { line: rounded(0.645, 0.44, 0.725, 0.64, 0.02), width: 0.022, part: 'train' },
    { line: [[0.4, 0.72], [0.6, 0.72]], width: 0.035, part: 'train' },
    ...[0.31, 0.69].map((x): Piece => ({ fill: disc(x, 0.32, 0.038), weight: 1.8, part: 'train' })),
    ...[[[0.36, 0.17], [0.25, 0.04]], [[0.64, 0.17], [0.75, 0.04]]].map((rail): Piece => ({ line: rail as unknown as XY[], width: 0.032 })),
    { line: [[0.31, 0.1], [0.69, 0.1]], width: 0.022 },
  ],
  motion: { kind: 'pulse', part: 'train', centre: [0.5, 0.5], seconds: 2.4, amount: 0.05 },
};
