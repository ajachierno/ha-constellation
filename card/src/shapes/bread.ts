import type { Shape } from './shape';

export const bread: Shape = {
  id: 'bread',
  label: 'Bread',
  family: 'home',
  keywords: ['bread', 'loaf', 'loaf of bread', 'toast', 'toaster', 'sandwich', 'sandwiches', 'bakery'],
  outline: [
    // The cut face, then the loaf behind it with the scores in its crust.
    { line: [[0.12, 0.15], [0.49, 0.15], [0.49, 0.47], [0.55, 0.54], [0.57, 0.63], [0.54, 0.72], [0.47, 0.79], [0.38, 0.82], [0.23, 0.82], [0.14, 0.79], [0.07, 0.72], [0.04, 0.63], [0.06, 0.54], [0.12, 0.47], [0.12, 0.15]], width: 0.045 },
    { line: [[0.38, 0.82], [0.77, 0.82], [0.86, 0.79], [0.93, 0.72], [0.96, 0.63], [0.94, 0.54], [0.88, 0.47], [0.88, 0.15], [0.49, 0.15]], width: 0.045 },
    { line: [[0.59, 0.82], [0.67, 0.76], [0.7, 0.66]], width: 0.028 },
    { line: [[0.73, 0.82], [0.81, 0.76], [0.84, 0.66]], width: 0.028 },
    { line: [[0.21, 0.6], [0.24, 0.63]], width: 0.026 },
    { line: [[0.35, 0.5], [0.38, 0.53]], width: 0.026 },
    { line: [[0.25, 0.32], [0.28, 0.35]], width: 0.026 },
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.03 },
};
