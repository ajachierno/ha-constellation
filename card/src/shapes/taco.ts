import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const FOLD: XY = [0.5, 0.25];
/** The filling, in bumps round the edge of the shell. */
const filling = [34, 62, 90, 118, 146].map(
  (turn): Piece => ({ arc: [...around(FOLD, 0.4, turn), 0.115, turn - 100, turn + 100], width: 0.034 }),
);
const spots = ([[0.33, 0.36], [0.5, 0.49], [0.66, 0.35]] as const).map(
  ([x, y]): Piece => ({ line: [[x - 0.025, y], [x + 0.025, y + 0.015]], width: 0.026 }),
);

export const taco: Shape = {
  id: 'taco',
  label: 'Taco',
  family: 'home',
  keywords: ['taco', 'tacos', 'taco night', 'taco tuesday', 'burrito', 'burritos'],
  outline: [
    { arc: [...FOLD, 0.41, 0, 180], width: 0.045 },
    { line: [[0.09, 0.25], [0.1, 0.21], [0.14, 0.19], [0.86, 0.19], [0.9, 0.21], [0.91, 0.25]], width: 0.045 },
    ...filling,
    ...spots,
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 10 },
};
