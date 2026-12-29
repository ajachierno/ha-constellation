import { disc, mirrored, rounded } from './draw';
import type { Piece, Shape } from './shape';

export const coat: Shape = {
  id: 'coat',
  label: 'Coat',
  family: 'home',
  keywords: ['bring a coat', 'wear a coat', 'your coat', 'winter coat', 'winter coats', 'warm coat', 'heavy coat', 'trench coat', 'overcoat', 'parka'],
  outline: [
    // Long, belted, and wider at the hem.
    ...mirrored([[0.39, 0.93], [0.29, 0.88], [0.23, 0.78], [0.13, 0.4], [0.23, 0.36], [0.32, 0.66]], { width: 0.038 }),
    ...mirrored([[0.32, 0.7], [0.34, 0.53]], { width: 0.038 }),
    ...mirrored([[0.34, 0.46], [0.23, 0.04], [0.5, 0.04]], { width: 0.042 }),
    { line: rounded(0.33, 0.46, 0.67, 0.53, 0.015), width: 0.026 },
    // The lapels, and the front lapped over.
    ...mirrored([[0.39, 0.93], [0.32, 0.77], [0.39, 0.77], [0.5, 0.64]], { width: 0.028 }),
    ...mirrored([[0.39, 0.93], [0.43, 0.8], [0.5, 0.64]], { width: 0.026 }),
    { arc: [0.5, 0.93, 0.11, 180, 0], ry: 0.04, width: 0.034 },
    { line: [[0.5, 0.45], [0.5, 0.05]], width: 0.024 },
    // Two rows of buttons.
    ...[[0.43, 0.6], [0.57, 0.6], [0.42, 0.37], [0.58, 0.37], [0.41, 0.24], [0.59, 0.24]].map(([x, y]): Piece => ({ fill: disc(x!, y!, 0.018), weight: 1.4 })),
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 30 },
};
