import type { Shape } from './shape';

export const sleigh: Shape = {
  id: 'sleigh',
  label: 'Sleigh',
  family: 'travel',
  keywords: ['sleigh', 'sleighs', 'sleigh ride', 'sleigh rides', 'sleigh bells', 'jingle bells', "santa's sleigh"],
  outline: [
    // The body: a high back that curls over, the seat, and the front.
    {
      line: [
        ...[[0.1, 0.72], [0.06, 0.78], [0.08, 0.85], [0.15, 0.87], [0.21, 0.82], [0.23, 0.72], [0.27, 0.6], [0.35, 0.53], [0.48, 0.51]] as const,
        ...[[0.6, 0.54], [0.69, 0.62], [0.76, 0.7], [0.84, 0.71], [0.88, 0.65], [0.84, 0.59]] as const,
      ],
      width: 0.045,
    },
    { line: [[0.1, 0.72], [0.12, 0.55], [0.16, 0.41], [0.24, 0.32], [0.36, 0.29], [0.62, 0.29], [0.74, 0.33], [0.82, 0.43], [0.84, 0.59]], width: 0.045 },
    // A line of trim along the side.
    { line: [[0.21, 0.49], [0.27, 0.41], [0.36, 0.38], [0.6, 0.38], [0.69, 0.42], [0.74, 0.5]], width: 0.024 },
    // The runner, and what holds it.
    { line: [[0.04, 0.12], [0.78, 0.12], [0.88, 0.14], [0.95, 0.21], [0.96, 0.3], [0.91, 0.36], [0.85, 0.33], [0.86, 0.27]], width: 0.042 },
    { line: [[0.32, 0.29], [0.26, 0.12]], width: 0.032 },
    { line: [[0.64, 0.29], [0.7, 0.12]], width: 0.032 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.6, degrees: 4 },
    { kind: 'bob', seconds: 3.4, x: 0.025 },
  ],
};
