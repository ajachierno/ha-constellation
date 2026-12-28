import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const bottle: Shape = {
  id: 'bottle',
  label: 'Bottle',
  family: 'home',
  keywords: ['bottle', 'bottles', 'water bottle', 'soda', 'ketchup', 'olive oil', 'shampoo'],
  outline: [
    { line: rounded(0.41, 0.86, 0.59, 0.96, 0.02), width: 0.036 },
    ...mirrored([[0.43, 0.86], [0.43, 0.7], [0.4, 0.62], [0.33, 0.55], [0.29, 0.47], [0.28, 0.4], [0.28, 0.1], [0.3, 0.06], [0.34, 0.04], [0.5, 0.04]], { width: 0.045 }),
    // The label.
    { line: [[0.28, 0.38], [0.72, 0.38]], width: 0.03 },
    { line: [[0.28, 0.17], [0.72, 0.17]], width: 0.03 },
    { line: [[0.38, 0.31], [0.62, 0.31]], width: 0.022 },
    { line: [[0.42, 0.24], [0.58, 0.24]], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 12 },
};
