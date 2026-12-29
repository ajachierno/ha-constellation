import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const slots = [0.39, 0.5, 0.61].map((x): Piece => ({ line: rounded(x - 0.02, 0.66, x + 0.02, 0.87, 0.019), width: 0.02 }));

export const spatula: Shape = {
  id: 'spatula',
  label: 'Spatula',
  family: 'home',
  keywords: ['spatula', 'spatulas', 'flip the pancakes', 'pancake turner', 'kitchen utensil', 'kitchen utensils', 'cooking utensils'],
  outline: [
    { line: [[0.33, 0.57], [0.67, 0.57], [0.71, 0.61], [0.75, 0.93], [0.72, 0.97], [0.28, 0.97], [0.25, 0.93], [0.29, 0.61], [0.33, 0.57]], width: 0.045 },
    ...slots,
    { line: [[0.5, 0.57], [0.5, 0.4]], width: 0.045 },
    { line: rounded(0.44, 0.03, 0.56, 0.4, 0.055), width: 0.04 },
    { line: [[0.5, 0.09], [0.5, 0.13]], width: 0.025 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 14 },
};
