import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** How far out a strand is at each height, for each place it is from the middle. */
const HANG = [[0.04, 0.44], [0.075, 0.37], [0.1, 0.27], [0.108, 0.17], [0.11, 0.09]] as const;
const strand = (i: number): XY[] => HANG.map(([out, y]): XY => [0.5 + i * out, y]);
/** Two strands that are one loop of yarn, joined at the floor. */
const loop = (i: number): Piece => ({
  line: [...strand(i), [0.5 + (i + 0.25) * 0.11, 0.05], [0.5 + (i + 0.75) * 0.11, 0.05], ...strand(i + 1).reverse()],
  width: 0.032,
});

export const mop: Shape = {
  id: 'mop',
  label: 'Mop',
  family: 'home',
  keywords: ['mop', 'mops', 'mopped', 'mop head', 'wet mop', 'mop and bucket', 'mop the kitchen', 'mop the floors', 'robot mop'],
  outline: [
    { line: [[0.5, 0.97], [0.5, 0.54]], width: 0.048 },
    { line: rounded(0.32, 0.44, 0.68, 0.54, 0.035), width: 0.038 },
    ...[-3.5, -1.5, 0.5, 2.5].map(loop),
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 10 },
};
