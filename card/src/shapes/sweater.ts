import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

export const sweater: Shape = {
  id: 'sweater',
  label: 'Sweater',
  family: 'home',
  keywords: ['sweater', 'sweaters', 'cardigan', 'cardigans', 'pullover', 'knitwear', 'sweater weather'],
  outline: [
    ...mirrored([[0.36, 0.9], [0.23, 0.84], [0.14, 0.7], [0.03, 0.27], [0.18, 0.22], [0.27, 0.56]], { width: 0.045 }),
    ...mirrored([[0.27, 0.62], [0.27, 0.08], [0.5, 0.08]], { width: 0.045 }),
    // The round neck.
    { arc: [0.5, 0.9, 0.14, 0, 360], ry: 0.045, width: 0.028 },
    { arc: [0.5, 0.9, 0.14, 180, 360], ry: 0.11, width: 0.03 },
    // The ribbed hem and cuffs.
    { line: [[0.27, 0.18], [0.73, 0.18]], width: 0.024 },
    ...[0.35, 0.425, 0.5, 0.575, 0.65].map((x): Piece => ({ line: [[x, 0.1], [x, 0.17]], width: 0.018 })),
    ...mirrored([[0.05, 0.35], [0.2, 0.3]], { width: 0.024 }),
    // The knitted pattern across the chest.
    { line: [[0.29, 0.52], [0.36, 0.6], [0.43, 0.52], [0.5, 0.6], [0.57, 0.52], [0.64, 0.6], [0.71, 0.52]], width: 0.03 },
    { line: [[0.29, 0.4], [0.36, 0.48], [0.43, 0.4], [0.5, 0.48], [0.57, 0.4], [0.64, 0.48], [0.71, 0.4]], width: 0.03 },
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 30 },
};
