import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const STARTER: XY = [0.28, 0.42];

export const generator: Shape = {
  id: 'generator',
  label: 'Generator',
  family: 'tools',
  keywords: ['generator', 'generators', 'backup generator', 'backup power', 'standby power'],
  outline: [
    // The frame it is carried by.
    { line: rounded(0.04, 0.18, 0.96, 0.84, 0.08), width: 0.045 },
    // The fuel tank, with its cap.
    { line: [[0.04, 0.62], [0.96, 0.62]], width: 0.032 },
    { line: [[0.42, 0.84], [0.42, 0.93], [0.58, 0.93], [0.58, 0.84]], width: 0.036 },
    // The starter.
    { arc: [...STARTER, 0.13, 0, 360], width: 0.034 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(STARTER, 0.09, turn), around(STARTER, 0.09, turn + 180)], width: 0.022, part: 'starter' })),
    // The panel.
    { line: [[0.71, 0.58], [0.58, 0.41], [0.69, 0.41], [0.65, 0.24], [0.8, 0.45], [0.69, 0.45], [0.71, 0.58]], width: 0.03, weight: 1.3, part: 'bolt' },
    { line: [[0.16, 0.73], [0.84, 0.73]], width: 0.022 },
    // A wheel and a foot.
    { arc: [0.22, 0.12, 0.085, 0, 360], width: 0.042 },
    { fill: disc(0.22, 0.12, 0.025) },
    { line: [[0.72, 0.18], [0.72, 0.05], [0.86, 0.05], [0.86, 0.18]], width: 0.04 },
  ],
  motion: [
    { kind: 'hands', pivot: STARTER, turns: { starter: 1.8 } },
    { kind: 'bob', seconds: 0.45, y: 0.005 },
  ],
};
