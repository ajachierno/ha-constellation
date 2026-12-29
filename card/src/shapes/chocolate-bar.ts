import type { Shape } from './shape';

export const chocolateBar: Shape = {
  id: 'chocolate-bar',
  label: 'Chocolate bar',
  family: 'good news',
  keywords: ['chocolate', 'chocolates', 'chocolate bar', 'chocolate bars', 'dark chocolate', 'milk chocolate', 'white chocolate', 'cacao'],
  outline: [
    // The bar, with a bite out of the corner.
    { line: [[0.24, 0.46], [0.24, 0.96], [0.53, 0.96], [0.54, 0.89], [0.6, 0.86], [0.63, 0.79], [0.7, 0.77], [0.76, 0.71], [0.76, 0.46]], width: 0.042 },
    { line: [[0.413, 0.46], [0.413, 0.96]], width: 0.028 },
    { line: [[0.587, 0.46], [0.587, 0.86]], width: 0.028 },
    { line: [[0.24, 0.8], [0.62, 0.8]], width: 0.028 },
    { line: [[0.24, 0.63], [0.76, 0.63]], width: 0.028 },
    // The torn wrapper.
    { line: [[0.19, 0.48], [0.19, 0.04], [0.81, 0.04], [0.81, 0.48]], width: 0.045 },
    { line: [[0.19, 0.48], [0.27, 0.41], [0.35, 0.48], [0.43, 0.41], [0.5, 0.48], [0.57, 0.41], [0.65, 0.48], [0.73, 0.41], [0.81, 0.48]], width: 0.034 },
    { line: [[0.19, 0.31], [0.81, 0.31]], width: 0.028 },
    { line: [[0.19, 0.14], [0.81, 0.14]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 10 },
};
