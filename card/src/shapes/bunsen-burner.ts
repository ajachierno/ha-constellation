import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const bunsenBurner: Shape = {
  id: 'bunsen-burner',
  label: 'Bunsen burner',
  family: 'data',
  keywords: ['bunsen burner', 'bunsen burners', 'lab burner', 'open flame', 'blue flame'],
  outline: [
    // The flame, and the bright cone inside it.
    ...mirrored([[0.44, 0.56], [0.36, 0.66], [0.37, 0.76], [0.45, 0.87], [0.5, 0.97]], { width: 0.042, part: 'flame' }),
    { line: [[0.46, 0.6], [0.45, 0.68], [0.5, 0.79], [0.55, 0.68], [0.54, 0.6]], width: 0.028, part: 'flame' },
    // The tube, with the collar that lets in the air.
    { line: [[0.43, 0.13], [0.43, 0.52], [0.57, 0.52], [0.57, 0.13]], width: 0.042 },
    { line: rounded(0.38, 0.29, 0.62, 0.41, 0.02), width: 0.036 },
    { arc: [0.5, 0.35, 0.026, 0, 360], width: 0.022 },
    // The foot.
    { line: [[0.43, 0.14], [0.24, 0.1], [0.22, 0.04], [0.78, 0.04], [0.76, 0.1], [0.57, 0.14]], width: 0.046 },
    // The gas hose.
    { line: [[0.57, 0.22], [0.68, 0.22], [0.76, 0.25], [0.8, 0.31], [0.84, 0.37], [0.92, 0.39], [0.97, 0.39]], width: 0.042 },
  ],
  motion: { kind: 'pulse', seconds: 1.6, amount: 0.07, part: 'flame', centre: [0.5, 0.56] },
};
