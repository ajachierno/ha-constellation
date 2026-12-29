import { mirrored } from './draw';
import type { Shape } from './shape';

export const pear: Shape = {
  id: 'pear',
  label: 'Pear',
  family: 'home',
  keywords: ['pear', 'pears', 'pear tree', 'pear trees'],
  except: ['prickly pear'],
  outline: [
    ...mirrored(
      [[0.5, 0.8], [0.57, 0.79], [0.62, 0.74], [0.645, 0.66], [0.67, 0.58], [0.73, 0.49], [0.79, 0.4], [0.81, 0.29], [0.78, 0.18], [0.7, 0.09], [0.6, 0.045], [0.5, 0.055]],
      { width: 0.045 },
    ),
    { line: [[0.5, 0.8], [0.49, 0.88], [0.45, 0.97]], width: 0.038 },
    { line: [[0.51, 0.85], [0.57, 0.93], [0.67, 0.96], [0.79, 0.93], [0.72, 0.85], [0.62, 0.82], [0.51, 0.85]], width: 0.032 },
    { line: [[0.28, 0.32], [0.29, 0.22], [0.35, 0.15]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 11 },
};
