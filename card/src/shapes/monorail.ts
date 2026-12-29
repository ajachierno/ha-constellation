import type { Piece, Shape } from './shape';

/** A sleek train that sits astride one thick beam up on posts. */
export const monorail: Shape = {
  id: 'monorail',
  label: 'Monorail',
  family: 'travel',
  keywords: ['monorail', 'monorails', 'monorail station', 'elevated train', 'elevated rail', 'people mover', 'airport shuttle train'],
  outline: [
    { line: [[0.02, 0.42], [0.02, 0.86], [0.64, 0.86], [0.8, 0.8], [0.92, 0.66], [0.98, 0.5], [0.96, 0.42]], width: 0.042, part: 'train' },
    // The skirts that hang down either side of the beam.
    { line: [[0.02, 0.42], [0.02, 0.34], [0.36, 0.34], [0.4, 0.42], [0.56, 0.42], [0.6, 0.34], [0.92, 0.34], [0.96, 0.42]], width: 0.036, part: 'train' },
    { line: [[0.68, 0.62], [0.68, 0.77], [0.76, 0.75], [0.87, 0.62], [0.68, 0.62]], width: 0.024, part: 'train' },
    ...[0.08, 0.28, 0.48].map((x): Piece => ({ line: [[x, 0.62], [x, 0.77], [x + 0.14, 0.77], [x + 0.14, 0.62], [x, 0.62]], width: 0.024, part: 'train' })),
    { line: [[0.02, 0.53], [0.95, 0.53]], width: 0.02, part: 'train' },
    { line: [[0.02, 0.22], [0.98, 0.22]], width: 0.05, weight: 1.2 },
    { line: [[0.02, 0.29], [0.98, 0.29]], width: 0.03 },
    ...[0.24, 0.74].flatMap((x): Piece[] => [
      { line: [[x - 0.1, 0.21], [x - 0.04, 0.14], [x - 0.04, 0.03]], width: 0.034 },
      { line: [[x + 0.1, 0.21], [x + 0.04, 0.14], [x + 0.04, 0.03]], width: 0.034 },
    ]),
  ],
  motion: { kind: 'bob', part: 'train', seconds: 2.6, x: 0.018 },
};
