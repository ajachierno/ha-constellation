import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheel = (centre: XY, radius: number, part: string): Piece[] => [
  { arc: [...centre, radius, 0, 360], width: 0.042, part },
  { fill: disc(...centre, 0.03), part },
  ...[45, 135].map((turn): Piece => ({ line: [around(centre, radius, turn), around(centre, radius, turn + 180)], width: 0.02, part })),
];
const [REAR, FRONT]: [XY, XY] = [[0.38, 0.19], [0.85, 0.16]];

export const lawnMower: Shape = {
  id: 'lawn-mower',
  label: 'Lawn mower',
  family: 'home',
  keywords: ['lawn mower', 'lawn mowers', 'lawnmower', 'mower', 'mowing', 'mow the lawn', 'mow the grass', 'cut the grass', 'robot mower'],
  weak: ['lawn', 'mow'],
  outline: [
    ...wheel(REAR, 0.14, 'rear'),
    ...wheel(FRONT, 0.11, 'front'),
    // The deck.
    { line: [[0.53, 0.19], [0.73, 0.19]], width: 0.04 },
    { line: [[0.3, 0.34], [0.36, 0.42], [0.86, 0.42], [0.95, 0.3]], width: 0.045 },
    // The engine.
    { line: rounded(0.5, 0.42, 0.78, 0.6, 0.03), width: 0.038 },
    { line: [[0.56, 0.66], [0.72, 0.66]], width: 0.04 },
    { line: [[0.64, 0.6], [0.64, 0.66]], width: 0.03 },
    { line: [[0.56, 0.51], [0.72, 0.51]], width: 0.022 },
    // The handle.
    { line: [[0.38, 0.42], [0.14, 0.9], [0.03, 0.93]], width: 0.042 },
    { line: [[0.21, 0.76], [0.29, 0.6]], width: 0.06 },
  ],
  motion: [
    { kind: 'hands', pivot: REAR, pivots: { front: FRONT }, turns: { rear: 2.4, front: 1.9 } },
    { kind: 'bob', seconds: 4, x: 0.02 },
  ],
};
