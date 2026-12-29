import { around, rounded } from './draw';
import type { Piece, Shape } from './shape';

const STEPS = [-2, -1, 0, 1, 2];
// The pockets, all but the corners and the ones under the butter.
const pockets = STEPS.flatMap((row) =>
  STEPS.filter((column) => Math.abs(row) + Math.abs(column) < 4 && Math.abs(row) + Math.abs(column) > 1).map((column): Piece => {
    const [x, y] = [0.5 + column * 0.15, 0.5 + row * 0.15];
    return { line: rounded(x - 0.05, y - 0.05, x + 0.05, y + 0.05, 0.02), width: 0.024 };
  }),
);

export const waffle: Shape = {
  id: 'waffle',
  label: 'Waffle',
  family: 'home',
  keywords: ['waffle', 'waffles', 'waffle iron', 'waffle maker', 'belgian waffle', 'belgian waffles'],
  outline: [
    { arc: [0.5, 0.5, 0.46, 0, 360], width: 0.05 },
    ...pockets,
    { line: [20, 110, 200, 290, 380].map((turn) => around([0.5, 0.5], 0.15, turn)), width: 0.04, weight: 1.3 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 10 },
};
