import type { Shape } from './shape';

export const nestEgg: Shape = {
  id: 'nest-egg',
  label: 'Nest egg',
  family: 'money',
  keywords: ['nest egg', 'nest eggs', 'retirement', 'retirement savings', 'retirement fund', 'retire', 'pension', 'pensions', 'social security', 'emergency fund'],
  outline: [
    // The egg stands in the nest.
    { arc: [0.5, 0.6, 0.23, 0, 180], ry: 0.36, width: 0.045, part: 'egg' },
    { arc: [0.5, 0.6, 0.23, 180, 218], ry: 0.22, width: 0.045, part: 'egg' },
    { arc: [0.5, 0.6, 0.23, 0, -38], ry: 0.22, width: 0.045, part: 'egg' },
    { arc: [0.5, 0.735, 0.07, 25, 270], ry: 0.055, width: 0.036, weight: 1.4, part: 'egg' },
    { arc: [0.5, 0.625, 0.07, 90, -155], ry: 0.055, width: 0.036, weight: 1.4, part: 'egg' },
    { line: [[0.5, 0.83], [0.5, 0.53]], width: 0.026, weight: 1.4, part: 'egg' },
    // The bowl of twigs.
    { line: [[0.02, 0.45], [0.35, 0.4], [0.68, 0.42], [0.98, 0.47]], width: 0.036 },
    { line: [[0.05, 0.37], [0.3, 0.44], [0.62, 0.37], [0.95, 0.38]], width: 0.032 },
    { arc: [0.5, 0.4, 0.42, 185, 355], ry: 0.35, width: 0.045 },
    { line: [[0.13, 0.29], [0.4, 0.23], [0.7, 0.3]], width: 0.028 },
    { line: [[0.35, 0.3], [0.62, 0.21], [0.87, 0.28]], width: 0.028 },
    { line: [[0.23, 0.18], [0.5, 0.14], [0.74, 0.17]], width: 0.028 },
  ],
  motion: { kind: 'bob', part: 'egg', seconds: 2.8, y: 0.014 },
};
