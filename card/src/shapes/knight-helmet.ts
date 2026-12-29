import { disc, mirrored } from './draw';
import type { Piece, Shape } from './shape';

export const knightHelmet: Shape = {
  id: 'knight-helmet',
  label: 'Knight helmet',
  family: 'travel',
  keywords: ['knight', 'knights', 'knight in shining armor', 'knight in shining armour', 'suit of armor', 'suit of armour', 'round table', 'jousting', 'chivalry'],
  except: ['golden knights', 'vegas knights', 'black knights', 'scarlet knights'],
  outline: [
    ...mirrored([[0.5, 0.79], [0.36, 0.76], [0.26, 0.67], [0.22, 0.55], [0.22, 0.2], [0.34, 0.11], [0.5, 0.05]], { width: 0.046 }),
    // The slits to see through, and the ridge down the front.
    ...mirrored([[0.22, 0.58], [0.4, 0.56], [0.5, 0.52]], { width: 0.03 }),
    ...mirrored([[0.22, 0.45], [0.4, 0.43], [0.5, 0.39]], { width: 0.03 }),
    { fill: [[0.27, 0.535], [0.44, 0.505], [0.44, 0.465], [0.27, 0.49]], weight: 1.2 },
    { fill: [[0.73, 0.535], [0.56, 0.505], [0.56, 0.465], [0.73, 0.49]], weight: 1.2 },
    { line: [[0.5, 0.39], [0.5, 0.05]], width: 0.032 },
    // Holes to breathe through.
    ...[[0.32, 0.33], [0.41, 0.3], [0.32, 0.22], [0.41, 0.19]].flatMap(([x, y]): Piece[] => [
      { fill: disc(x!, y!, 0.021), weight: 1.8 },
      { fill: disc(1 - x!, y!, 0.021), weight: 1.8 },
    ]),
    // The plume.
    { line: [[0.5, 0.79], [0.44, 0.88], [0.5, 0.95], [0.64, 0.96], [0.79, 0.9], [0.9, 0.77], [0.94, 0.58], [0.86, 0.67], [0.76, 0.76], [0.63, 0.81], [0.5, 0.79]], width: 0.036, part: 'plume' },
  ],
  motion: [
    { kind: 'pulse', part: 'plume', centre: [0.5, 0.79], seconds: 1.8, amount: 0.07 },
    { kind: 'sway', seconds: 6, degrees: 22 },
  ],
};
