import type { Shape } from './shape';

export const coffeeMaker: Shape = {
  id: 'coffee-maker',
  label: 'Coffee maker',
  family: 'home',
  keywords: ['coffee maker', 'coffee makers', 'coffee machine', 'coffee pot', 'espresso machine', 'espresso', 'brewing coffee', 'coffee is brewing', 'brew coffee', 'pot of coffee', 'coffee is ready', 'coffee filter', 'coffee filters', 'decaf'],
  outline: [
    // The machine: a head over the pot, the tank behind and the hot plate below.
    { line: [[0.1, 0.96], [0.9, 0.96], [0.9, 0.04], [0.1, 0.04], [0.1, 0.13], [0.7, 0.13], [0.7, 0.72], [0.1, 0.72], [0.1, 0.96]], width: 0.046, weight: 1.1 },
    { line: [[0.28, 0.72], [0.32, 0.64], [0.48, 0.64], [0.52, 0.72]], width: 0.034 },
    { arc: [0.24, 0.84, 0.035, 0, 360], width: 0.026 },
    { line: [[0.36, 0.84], [0.58, 0.84]], width: 0.026 },
    { line: [[0.8, 0.3], [0.8, 0.62]], width: 0.03 },
    // The glass pot, half full, and its handle.
    { line: [[0.3, 0.5], [0.24, 0.4], [0.22, 0.3], [0.25, 0.2], [0.55, 0.2], [0.58, 0.3], [0.56, 0.4], [0.5, 0.5], [0.3, 0.5]], width: 0.038 },
    { line: [[0.23, 0.35], [0.57, 0.35]], width: 0.024 },
    { line: [[0.27, 0.45], [0.13, 0.45], [0.11, 0.27], [0.21, 0.25]], width: 0.034 },
    { line: [[0.4, 0.61], [0.4, 0.55]], width: 0.028, weight: 1.6, part: 'drip' },
  ],
  motion: { kind: 'fall', parts: ['drip'], seconds: 1.8, distance: 0.08 },
};
