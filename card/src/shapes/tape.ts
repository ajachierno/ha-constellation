import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const REEL: XY = [0.36, 0.58];

export const tape: Shape = {
  id: 'tape',
  label: 'Tape dispenser',
  family: 'tools',
  keywords: ['tape dispenser', 'sticky tape', 'clear tape', 'masking tape', 'duct tape', 'packing tape', 'painters tape', 'electrical tape', 'roll of tape'],
  outline: [
    // The roll and its hub.
    { arc: [...REEL, 0.32, 0, 360], width: 0.045, weight: 1.2 },
    { arc: [...REEL, 0.16, 0, 360], width: 0.034 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(REEL, 0.12, turn), around(REEL, 0.12, turn + 180)], width: 0.02, part: 'hub' })),
    // The strip, off the top of the roll and over the cutter.
    { line: [[0.573, 0.82], [0.9, 0.52], [0.98, 0.5]], width: 0.03 },
    // The stand.
    { line: [[0.07, 0.44], [0.04, 0.3], [0.04, 0.12], [0.96, 0.12], [0.96, 0.4]], width: 0.045 },
    { line: [[0.62, 0.38], [0.72, 0.34], [0.8, 0.4]], width: 0.04 },
    // The teeth.
    { line: [[0.8, 0.4], [0.82, 0.46], [0.85, 0.4], [0.88, 0.46], [0.91, 0.4], [0.94, 0.46], [0.96, 0.4]], width: 0.022 },
  ],
  motion: { kind: 'hands', pivot: REEL, turns: { hub: 5 } },
};
