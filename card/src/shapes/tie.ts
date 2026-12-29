import { mirrored } from './draw';
import type { Shape } from './shape';

export const tie: Shape = {
  id: 'tie',
  label: 'Necktie',
  family: 'home',
  keywords: ['necktie', 'neckties', 'wear a tie', 'wearing a tie', 'suit and tie', 'shirt and tie', 'silk tie', 'tie clip', 'windsor knot'],
  outline: [
    // The collar.
    ...mirrored([[0.42, 0.86], [0.3, 0.64], [0.16, 0.8], [0.3, 0.97], [0.42, 0.86]], { width: 0.034 }),
    { arc: [0.5, 0.97, 0.2, 180, 360], ry: 0.06, width: 0.028 },
    // The knot and the blade.
    { line: [[0.42, 0.87], [0.58, 0.87], [0.55, 0.73], [0.45, 0.73], [0.42, 0.87]], width: 0.036 },
    { line: [[0.45, 0.73], [0.35, 0.18], [0.5, 0.03], [0.65, 0.18], [0.55, 0.73]], width: 0.045 },
    // The stripes.
    { line: [[0.42, 0.52], [0.56, 0.63]], width: 0.03 },
    { line: [[0.395, 0.38], [0.59, 0.52]], width: 0.03 },
    { line: [[0.37, 0.24], [0.61, 0.41]], width: 0.03 },
    { line: [[0.42, 0.14], [0.635, 0.29]], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 7 },
};
