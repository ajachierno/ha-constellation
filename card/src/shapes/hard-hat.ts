import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const hardHat: Shape = {
  id: 'hard-hat',
  label: 'Hard hat',
  family: 'tools',
  keywords: ['hard hat', 'hard hats', 'hardhat', 'safety helmet', 'construction worker', 'construction workers', 'construction crew'],
  outline: [
    // The shell, on each side of the ridge.
    { arc: [0.5, 0.36, 0.38, 0, 76], ry: 0.43, width: 0.048 },
    { arc: [0.5, 0.36, 0.38, 104, 180], ry: 0.43, width: 0.048 },
    { line: [[0.41, 0.36], [0.41, 0.82], [0.44, 0.86], [0.56, 0.86], [0.59, 0.82], [0.59, 0.36]], width: 0.042 },
    ...mirrored([[0.27, 0.36], [0.27, 0.52], [0.3, 0.64]], { width: 0.03 }),
    // The peak.
    { line: rounded(0.04, 0.2, 0.96, 0.34, 0.06), width: 0.045 },
  ],
  motion: [
    { kind: 'bob', seconds: 2.6, y: 0.03 },
    { kind: 'rock', seconds: 3.4, degrees: 7 },
  ],
};
