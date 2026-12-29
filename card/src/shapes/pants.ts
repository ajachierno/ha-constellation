import { disc, mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const pants: Shape = {
  id: 'pants',
  label: 'Pants',
  family: 'home',
  keywords: ['pants', 'trousers', 'jeans', 'sweatpants', 'leggings', 'khakis', 'pajama pants'],
  except: ['smarty pants', 'fancy pants'],
  outline: [
    { line: rounded(0.26, 0.86, 0.74, 0.96, 0.02), width: 0.036 },
    // The outside of each leg, the turn-up and the inside.
    ...mirrored([[0.27, 0.86], [0.23, 0.66], [0.17, 0.04], [0.41, 0.04], [0.5, 0.6]], { width: 0.045 }),
    ...mirrored([[0.19, 0.12], [0.42, 0.12]], { width: 0.024 }),
    // The fly and the pockets.
    { line: [[0.5, 0.86], [0.5, 0.6]], width: 0.026 },
    { line: [[0.57, 0.85], [0.57, 0.73], [0.51, 0.67]], width: 0.018 },
    ...mirrored([[0.37, 0.85], [0.35, 0.77], [0.25, 0.74]], { width: 0.024 }),
    { fill: disc(0.5, 0.91, 0.02), weight: 1.4 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 28 },
};
