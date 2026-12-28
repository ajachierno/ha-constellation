import { mirrored } from './draw';
import type { Shape } from './shape';

export const cupcake: Shape = {
  id: 'cupcake',
  label: 'Cupcake',
  family: 'good news',
  keywords: ['cupcake', 'cupcakes', 'muffin', 'muffins', 'frosting'],
  outline: [
    // The paper case and its pleats.
    { line: [[0.2, 0.4], [0.29, 0.05], [0.71, 0.05], [0.8, 0.4]], width: 0.045 },
    ...mirrored([[0.35, 0.37], [0.39, 0.09]], { width: 0.024 }),
    { line: [[0.5, 0.37], [0.5, 0.09]], width: 0.024 },
    // The frosting in three rounds, each smaller than the one below.
    { line: [[0.21, 0.4], [0.79, 0.4]], width: 0.04 },
    { arc: [0.21, 0.485, 0.085, 100, 270], width: 0.042 },
    { arc: [0.79, 0.485, 0.085, 80, -90], width: 0.042 },
    { line: [[0.2, 0.57], [0.44, 0.52], [0.72, 0.56]], width: 0.026 },
    { arc: [0.3, 0.635, 0.07, 100, 260], width: 0.042 },
    { arc: [0.7, 0.635, 0.07, 80, -80], width: 0.042 },
    { line: [[0.29, 0.705], [0.48, 0.665], [0.64, 0.7]], width: 0.026 },
    { line: [[0.29, 0.705], [0.33, 0.77], [0.41, 0.82]], width: 0.042 },
    { line: [[0.71, 0.705], [0.67, 0.77], [0.59, 0.82]], width: 0.042 },
    { arc: [0.5, 0.875, 0.085, 0, 360], width: 0.036 },
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.03 },
};
