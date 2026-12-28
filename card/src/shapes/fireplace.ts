import type { Shape } from './shape';

export const fireplace: Shape = {
  id: 'fireplace',
  label: 'Fireplace',
  family: 'home',
  keywords: ['fireplace', 'fireplaces', 'chimney', 'log fire', 'wood stove', 'hearth'],
  outline: [
    // The mantel.
    { line: [[0.04, 0.92], [0.96, 0.92], [0.96, 0.8], [0.04, 0.8], [0.04, 0.92]], width: 0.045 },
    { line: [[0.11, 0.8], [0.11, 0.07]], width: 0.045 },
    { line: [[0.89, 0.8], [0.89, 0.07]], width: 0.045 },
    { line: [[0.03, 0.07], [0.97, 0.07]], width: 0.05 },
    // The opening.
    { line: [[0.24, 0.07], [0.24, 0.5]], width: 0.035 },
    { arc: [0.5, 0.5, 0.26, 180, 0], ry: 0.19, width: 0.035 },
    { line: [[0.76, 0.5], [0.76, 0.07]], width: 0.035 },
    // The fire, on its logs.
    {
      line: [[0.42, 0.21], [0.36, 0.28], [0.36, 0.37], [0.41, 0.45], [0.44, 0.39], [0.48, 0.48], [0.52, 0.58], [0.57, 0.48], [0.59, 0.41], [0.62, 0.44], [0.64, 0.36], [0.63, 0.27], [0.58, 0.21]],
      width: 0.035, weight: 1.4, part: 'fire',
    },
    { line: [[0.47, 0.22], [0.46, 0.29], [0.51, 0.38], [0.55, 0.29], [0.54, 0.22]], width: 0.026, weight: 1.2, part: 'fire' },
    { line: [[0.33, 0.12], [0.67, 0.18]], width: 0.045 },
    { line: [[0.33, 0.18], [0.67, 0.12]], width: 0.045 },
  ],
  motion: { kind: 'pulse', part: 'fire', centre: [0.5, 0.2], seconds: 1.1, amount: 0.12 },
};
