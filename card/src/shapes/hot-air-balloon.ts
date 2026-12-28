import type { Shape } from './shape';

export const hotAirBalloon: Shape = {
  id: 'hot-air-balloon',
  label: 'Hot air balloon',
  family: 'travel',
  keywords: ['hot air balloon', 'hot air balloons', 'balloon ride', 'balloon festival'],
  outline: [
    { arc: [0.5, 0.65, 0.33, -30, 210], width: 0.045 },
    { line: [[0.214, 0.485], [0.4, 0.27], [0.6, 0.27], [0.786, 0.485]], width: 0.042 },
    // The seams of the cloth.
    { arc: [0.5, 0.65, 0.14, -25, 205], ry: 0.33, width: 0.026 },
    { line: [[0.373, 0.51], [0.46, 0.27]], width: 0.026 },
    { line: [[0.627, 0.51], [0.54, 0.27]], width: 0.026 },
    { line: [[0.41, 0.27], [0.42, 0.16]], width: 0.018 },
    { line: [[0.59, 0.27], [0.58, 0.16]], width: 0.018 },
    { line: [[0.4, 0.16], [0.6, 0.16], [0.58, 0.02], [0.42, 0.02], [0.4, 0.16]], width: 0.036, weight: 1.2 },
    { line: [[0.41, 0.09], [0.59, 0.09]], width: 0.018 },
  ],
  motion: [
    { kind: 'bob', seconds: 4.4, y: 0.035 },
    { kind: 'rock', seconds: 5.6, degrees: 4 },
  ],
};
