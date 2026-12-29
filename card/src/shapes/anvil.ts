import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const STRIKE: XY = [0.6, 0.72];
/** Sparks where the hammer has just come down. */
const spark = (degrees: number, from: number, to: number, part: string): Piece => ({
  line: [around(STRIKE, from, degrees), around(STRIKE, to, degrees)],
  width: 0.032,
  weight: 1.5,
  part,
});

export const anvil: Shape = {
  id: 'anvil',
  label: 'Anvil',
  family: 'tools',
  keywords: ['anvil', 'anvils', 'blacksmith', 'blacksmiths', 'metalworking', 'wrought iron', 'horseshoeing'],
  outline: [
    {
      line: [
        [0.03, 0.62], [0.28, 0.65], [0.95, 0.65], [0.95, 0.53], [0.76, 0.5], [0.65, 0.4], [0.65, 0.29], [0.72, 0.21], [0.84, 0.18], [0.84, 0.07],
        [0.23, 0.07], [0.23, 0.18], [0.35, 0.21], [0.42, 0.29], [0.42, 0.4], [0.32, 0.47], [0.18, 0.51], [0.08, 0.56], [0.03, 0.62],
      ],
      width: 0.048,
      weight: 1.2,
    },
    { line: [[0.28, 0.65], [0.28, 0.485]], width: 0.028 },
    { line: [[0.28, 0.56], [0.95, 0.56]], width: 0.022 },
    spark(90, 0.07, 0.22, 'spark1'),
    spark(55, 0.1, 0.2, 'spark2'),
    spark(125, 0.1, 0.2, 'spark2'),
    spark(22, 0.09, 0.24, 'spark1'),
    spark(158, 0.09, 0.24, 'spark1'),
  ],
  motion: [
    { kind: 'signal', parts: ['spark1', 'spark2'], seconds: 1.1, low: 0.1 },
    { kind: 'bob', seconds: 1.1, y: 0.012 },
  ],
};
