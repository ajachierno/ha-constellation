import { mirrored, rounded } from './draw';
import type { Piece, Shape } from './shape';

const stripes = [0.2, 0.31, 0.67, 0.78].map((x): Piece => ({ line: [[x + 0.05, 0.71], [x + 0.01, 0.62], [x - 0.02, 0.53]], width: 0.026 }));

export const sushi: Shape = {
  id: 'sushi',
  label: 'Sushi',
  family: 'home',
  keywords: ['sushi', 'sushi roll', 'sushi rolls', 'sashimi', 'chopsticks'],
  outline: [
    // A slice of salmon over a block of rice, held by a band of seaweed.
    ...mirrored([[0.39, 0.78], [0.3, 0.77], [0.21, 0.74], [0.13, 0.68], [0.07, 0.58], [0.04, 0.47], [0.05, 0.43], [0.1, 0.42], [0.22, 0.45], [0.39, 0.47]], { width: 0.045 }),
    ...stripes,
    ...mirrored([[0.13, 0.42], [0.11, 0.33], [0.13, 0.25], [0.19, 0.2], [0.39, 0.2]], { width: 0.042 }),
    { line: rounded(0.39, 0.17, 0.61, 0.82, 0.03), width: 0.045 },
    // Grains of rice.
    { line: [[0.21, 0.33], [0.25, 0.35]], width: 0.026 },
    { line: [[0.31, 0.27], [0.34, 0.3]], width: 0.026 },
    { line: [[0.67, 0.35], [0.71, 0.33]], width: 0.026 },
    { line: [[0.76, 0.28], [0.8, 0.3]], width: 0.026 },
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.035 },
};
