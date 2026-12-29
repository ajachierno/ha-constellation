import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

export const rug: Shape = {
  id: 'rug',
  label: 'Rug',
  family: 'home',
  keywords: ['rug', 'rugs', 'area rug', 'carpet', 'carpets', 'carpeting', 'carpeted'],
  except: ['red carpet', 'under the rug', 'under the carpet', 'rug pull', 'carpet bombing'],
  // From above, with a fringe at each end.
  outline: [
    { line: [[0.13, 0.2], [0.87, 0.2], [0.87, 0.8], [0.13, 0.8], [0.13, 0.2]], width: 0.042 },
    { line: [[0.22, 0.28], [0.78, 0.28], [0.78, 0.72], [0.22, 0.72], [0.22, 0.28]], width: 0.022 },
    { line: [[0.5, 0.67], [0.7, 0.5], [0.5, 0.33], [0.3, 0.5], [0.5, 0.67]], width: 0.032 },
    { line: [[0.5, 0.58], [0.59, 0.5], [0.5, 0.42], [0.41, 0.5], [0.5, 0.58]], width: 0.026 },
    ...[0.22, 0.29, 0.36, 0.43, 0.5, 0.57, 0.64, 0.71, 0.78].flatMap((y): Piece[] => mirrored([[0.12, y], [0.03, y]], { width: 0.02 })),
    ...mirrored([[0.22, 0.6], [0.31, 0.72]], { width: 0.022 }),
    ...mirrored([[0.22, 0.4], [0.31, 0.28]], { width: 0.022 }),
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 26 },
  depth: 0.05,
};
