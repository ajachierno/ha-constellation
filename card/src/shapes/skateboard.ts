import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const WHEELS: readonly XY[] = [[0.27, 0.41], [0.73, 0.41]];

export const skateboard: Shape = {
  id: 'skateboard',
  label: 'Skateboard',
  family: 'good news',
  keywords: ['skateboard', 'skateboards', 'skateboarding', 'skate park', 'skatepark'],
  outline: [
    // The deck from the side, turned up at both ends.
    { line: [[0.04, 0.68], [0.17, 0.56], [0.83, 0.56], [0.96, 0.68], [0.95, 0.74], [0.91, 0.73], [0.8, 0.63], [0.2, 0.63], [0.09, 0.73], [0.05, 0.74], [0.04, 0.68]], width: 0.036 },
    ...WHEELS.flatMap((centre, i): Piece[] => [
      { line: [[centre[0] - 0.08, 0.56], [centre[0], 0.47], [centre[0] + 0.08, 0.56]], width: 0.034 },
      { arc: [...centre, 0.085, 0, 360], width: 0.042, weight: 1.2 },
      ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.06, turn), around(centre, 0.06, turn + 180)], width: 0.015, part: `wheel${i + 1}` })),
    ]),
  ],
  motion: [
    { kind: 'hands', pivot: [0.5, 0.41], turns: { wheel1: 1.8, wheel2: 1.8 }, pivots: { wheel1: WHEELS[0]!, wheel2: WHEELS[1]! } },
    { kind: 'rock', seconds: 2.6, degrees: 9 },
  ],
};
