import { disc, mirrored } from './draw';
import type { Piece, Shape } from './shape';

export const skull: Shape = {
  id: 'skull',
  label: 'Skull',
  family: 'warning',
  keywords: ['skull', 'skulls', 'skeleton', 'poison', 'poisonous', 'toxic', 'deadly'],
  outline: [
    { arc: [0.5, 0.59, 0.37, -38, 218], width: 0.05 },
    ...mirrored([[0.208, 0.362], [0.24, 0.27], [0.3, 0.23], [0.3, 0.05], [0.5, 0.05]], { width: 0.05 }),
    // Teeth.
    ...[0.4, 0.5, 0.6].map((x): Piece => ({ line: [[x, 0.06], [x, 0.19]], width: 0.026, weight: 1.3 })),
    ...[0.34, 0.66].flatMap((x): Piece[] => [
      { fill: disc(x, 0.55, 0.105), weight: 0.6 },
      { arc: [x, 0.55, 0.105, 0, 360], width: 0.025 },
    ]),
    { line: [[0.5, 0.43], [0.445, 0.33], [0.555, 0.33], [0.5, 0.43]], width: 0.026, weight: 1.4 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 9 },
};
