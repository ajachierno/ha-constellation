import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TAIL: XY = [0.885, 0.62];

export const helicopter: Shape = {
  id: 'helicopter',
  label: 'Helicopter',
  family: 'travel',
  keywords: ['helicopter', 'helicopters', 'chopper'],
  outline: [
    { arc: [0.34, 0.44, 0.25, 35, 325], ry: 0.2, width: 0.042 },
    { line: [[0.545, 0.555], [0.79, 0.6]], width: 0.036 },
    { line: [[0.545, 0.325], [0.81, 0.55]], width: 0.036 },
    // The glass at the front.
    { line: [[0.35, 0.6], [0.35, 0.42], [0.12, 0.42]], width: 0.026 },
    { line: [[0.38, 0.64], [0.38, 0.79]], width: 0.036 },
    { line: [[0.02, 0.8], [0.74, 0.8]], width: 0.04, weight: 1.4, part: 'rotor' },
    ...[0, 90].map((turn): Piece => ({ line: [around(TAIL, 0.07, turn + 30), around(TAIL, 0.07, turn + 210)], width: 0.024, weight: 1.4, part: 'tail' })),
    { arc: [...TAIL, 0.1, 0, 360], width: 0.03, weight: 1.2 },
    // Skids.
    { line: [[0.24, 0.26], [0.2, 0.13]], width: 0.026 },
    { line: [[0.44, 0.26], [0.48, 0.13]], width: 0.026 },
    { line: [[0.05, 0.18], [0.1, 0.13], [0.62, 0.13]], width: 0.036 },
  ],
  motion: [
    { kind: 'hands', pivot: TAIL, turns: { tail: 0.9 } },
    // Seen from the side, a turning blade gets longer and shorter.
    { kind: 'pulse', part: 'rotor', centre: [0.38, 0.8], seconds: 0.6, amount: 0.25 },
    { kind: 'bob', seconds: 3, y: 0.03 },
  ],
};
