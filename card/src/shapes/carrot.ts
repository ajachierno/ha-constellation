import type { Shape } from './shape';

export const carrot: Shape = {
  id: 'carrot',
  label: 'Carrot',
  family: 'home',
  keywords: ['carrot', 'carrots', 'vegetable', 'vegetables', 'veggies'],
  except: ['carrot and stick'],
  outline: [
    { line: [[0.06, 0.06], [0.2, 0.36], [0.32, 0.58], [0.39, 0.66], [0.48, 0.7], [0.58, 0.68], [0.66, 0.61], [0.69, 0.51], [0.67, 0.42], [0.6, 0.34], [0.38, 0.21], [0.06, 0.06]], width: 0.045 },
    { line: [[0.27, 0.49], [0.37, 0.42]], width: 0.028 },
    { line: [[0.42, 0.24], [0.35, 0.31]], width: 0.028 },
    { line: [[0.55, 0.32], [0.47, 0.41]], width: 0.028 },
    // Three leaves.
    { line: [[0.6, 0.66], [0.52, 0.76], [0.5, 0.87], [0.55, 0.95], [0.62, 0.88], [0.64, 0.77], [0.6, 0.66]], width: 0.034, part: 'leaves' },
    { line: [[0.62, 0.64], [0.69, 0.77], [0.79, 0.86], [0.91, 0.89], [0.88, 0.77], [0.78, 0.68], [0.62, 0.64]], width: 0.034, part: 'leaves' },
    { line: [[0.66, 0.6], [0.77, 0.63], [0.88, 0.61], [0.95, 0.54], [0.87, 0.48], [0.76, 0.51], [0.66, 0.6]], width: 0.034, part: 'leaves' },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 11 },
};
