import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const WHEELS: readonly XY[] = [[0.27, 0.14], [0.71, 0.14]];

export const rollerSkate: Shape = {
  id: 'roller-skate',
  label: 'Roller skate',
  family: 'good news',
  keywords: ['roller skate', 'roller skates', 'roller skating', 'roller rink', 'roller derby', 'rollerblading', 'inline skates'],
  outline: [
    // The boot, with a stripe down its side.
    {
      line: [
        [0.15, 0.95], [0.5, 0.95], [0.5, 0.74], [0.56, 0.64], [0.72, 0.59], [0.84, 0.52], [0.87, 0.42], [0.86, 0.37],
        [0.12, 0.37], [0.12, 0.5], [0.16, 0.64], [0.15, 0.95],
      ],
      width: 0.045,
    },
    { line: [[0.27, 0.93], [0.29, 0.62], [0.44, 0.39]], width: 0.03 },
    { line: [[0.37, 0.93], [0.39, 0.65], [0.57, 0.39]], width: 0.03 },
    // The plate, the wheels and the toe stop.
    { line: [[0.12, 0.3], [0.86, 0.3]], width: 0.04 },
    ...WHEELS.flatMap((centre, i): Piece[] => [
      { arc: [...centre, 0.11, 0, 360], width: 0.045, weight: 1.2 },
      ...[0, 90].map((turn): Piece => ({ line: [around(centre, 0.08, turn), around(centre, 0.08, turn + 180)], width: 0.018, part: `wheel${i + 1}` })),
    ]),
    { line: rounded(0.86, 0.15, 0.96, 0.27, 0.03), width: 0.032 },
    { line: [[0.84, 0.3], [0.9, 0.27]], width: 0.032 },
  ],
  motion: [
    { kind: 'hands', pivot: [0.5, 0.14], turns: { wheel1: 1.8, wheel2: 1.8 }, pivots: { wheel1: WHEELS[0]!, wheel2: WHEELS[1]! } },
    { kind: 'shift', seconds: 2.6, x: 0.025 },
  ],
};
