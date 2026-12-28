import { disc } from './draw';
import type { Shape, XY } from './shape';

/** An edge of the cloth, waving out from the pole at height `y`. */
const wave = (y: number): XY[] =>
  Array.from({ length: 25 }, (_, i): XY => [0.18 + (i / 24) * 0.76, y + 0.055 * Math.sin((i / 24) * Math.PI * 2)]);
const cloth = [...wave(0.83), ...wave(0.4).reverse()];

export const flag: Shape = {
  id: 'flag',
  label: 'Flag',
  family: 'travel',
  keywords: ['flag', 'flags', 'flagged', 'flagpole', 'finish line', 'memorial day', 'independence day'],
  outline: [
    { line: [[0.15, 0.03], [0.15, 0.91]], width: 0.05 },
    { fill: disc(0.15, 0.945, 0.045), weight: 1.8 },
    { line: cloth, width: 0.045 },
    { fill: cloth, weight: 0.1 },
    // Folds in the cloth.
    { line: [[0.4, 0.8], [0.4, 0.51]], width: 0.018 },
    { line: [[0.7, 0.72], [0.7, 0.42]], width: 0.018 },
  ],
  motion: [
    { kind: 'rock', seconds: 3.2, degrees: 6 },
    { kind: 'sway', seconds: 4.2, degrees: 22 },
  ],
};
