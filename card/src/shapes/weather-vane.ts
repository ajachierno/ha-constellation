import type { Shape } from './shape';

/** A cockerel on an arrow, over the points of the compass. */
export const weatherVane: Shape = {
  id: 'weather-vane',
  label: 'Weather vane',
  family: 'weather',
  keywords: ['weather vane', 'weather vanes', 'weathervane', 'weathervanes', 'wind vane', 'weathercock'],
  outline: [
    {
      line: [
        [0.46, 0.55], [0.35, 0.6], [0.27, 0.7], [0.22, 0.87], [0.31, 0.87], [0.38, 0.79], [0.45, 0.73], [0.53, 0.76], [0.58, 0.86],
        [0.62, 0.92], [0.68, 0.92], [0.72, 0.88], [0.79, 0.85], [0.72, 0.82], [0.71, 0.7], [0.66, 0.6], [0.57, 0.55], [0.46, 0.55],
      ],
      width: 0.034,
    },
    // Comb, and legs.
    { line: [[0.59, 0.91], [0.59, 0.98], [0.635, 0.945], [0.665, 0.985], [0.69, 0.93]], width: 0.026 },
    { line: [[0.51, 0.55], [0.51, 0.45]], width: 0.034 },
    // The arrow.
    { line: [[0.12, 0.45], [0.94, 0.45]], width: 0.04 },
    { line: [[0.84, 0.53], [0.95, 0.45], [0.84, 0.37]], width: 0.036 },
    { line: [[0.06, 0.53], [0.13, 0.45], [0.06, 0.37]], width: 0.03 },
    { line: [[0.15, 0.53], [0.22, 0.45], [0.15, 0.37]], width: 0.03 },
    // The post, and west and east.
    { line: [[0.51, 0.45], [0.51, 0.02]], width: 0.042 },
    { line: [[0.3, 0.2], [0.72, 0.2]], width: 0.03 },
    { line: [[0.08, 0.27], [0.12, 0.13], [0.165, 0.23], [0.21, 0.13], [0.25, 0.27]], width: 0.028 },
    { line: [[0.9, 0.27], [0.79, 0.27], [0.79, 0.13], [0.9, 0.13]], width: 0.028 },
    { line: [[0.79, 0.2], [0.88, 0.2]], width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 24 },
};
