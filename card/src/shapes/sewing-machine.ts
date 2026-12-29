import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const WHEEL: XY = [0.88, 0.63];

export const sewingMachine: Shape = {
  id: 'sewing-machine',
  label: 'Sewing machine',
  family: 'tools',
  keywords: ['sewing machine', 'sewing machines', 'sewing', 'sew', 'needle and thread', 'seamstress', 'dressmaker', 'quilting'],
  outline: [
    // The base.
    { line: rounded(0.04, 0.08, 0.96, 0.24, 0.035), width: 0.044 },
    // The head, the arm and the column, in one line.
    {
      line: [
        [0.77, 0.24], [0.77, 0.74], [0.73, 0.8], [0.15, 0.8], [0.1, 0.75], [0.1, 0.47], [0.27, 0.47], [0.27, 0.58], [0.32, 0.62],
        [0.5, 0.62], [0.56, 0.56], [0.56, 0.24],
      ],
      width: 0.044,
    },
    // The needle and the foot.
    { line: [[0.185, 0.47], [0.185, 0.29]], width: 0.03, part: 'needle' },
    { line: [[0.11, 0.3], [0.26, 0.3]], width: 0.03 },
    // The wheel at the side.
    { arc: [...WHEEL, 0.085, 0, 360], width: 0.036 },
    ...[0, 90].map((turn): Piece => ({ line: [around(WHEEL, 0.06, turn), around(WHEEL, 0.06, turn + 180)], width: 0.018, part: 'wheel' })),
    // The reel of thread, and the thread to the needle.
    { line: [[0.53, 0.82], [0.67, 0.82]], width: 0.028 },
    { line: [[0.53, 0.96], [0.67, 0.96]], width: 0.028 },
    { line: [[0.56, 0.82], [0.56, 0.96]], width: 0.026 },
    { line: [[0.64, 0.82], [0.64, 0.96]], width: 0.026 },
    { line: [[0.56, 0.89], [0.24, 0.87], [0.185, 0.8], [0.185, 0.53]], width: 0.016 },
  ],
  motion: [
    { kind: 'bob', part: 'needle', seconds: 0.9, y: 0.03 },
    { kind: 'hands', pivot: WHEEL, turns: { wheel: 1.8 } },
  ],
};
