import type { Piece, Shape } from './shape';

const ball = (x: number, y: number, radius: number): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.028, part: 'balls' });

/** Snow billowing down a mountainside. */
export const avalanche: Shape = {
  id: 'avalanche',
  label: 'Avalanche',
  family: 'warning',
  keywords: ['avalanche', 'avalanches', 'avalanche warning', 'avalanche risk', 'avalanche danger', 'snow slide'],
  except: ['colorado avalanche', 'avalanche game', 'avalanche score'],
  outline: [
    { line: [[0.03, 0.55], [0.24, 0.96], [0.79, 0.06], [0.03, 0.06]], width: 0.046 },
    // Snow still on the peak.
    { line: [[0.11, 0.71], [0.18, 0.64], [0.23, 0.73], [0.29, 0.64], [0.37, 0.74]], width: 0.032 },
    // The billow, down to the ground.
    { arc: [0.48, 0.69, 0.1, 150, -10], width: 0.042, part: 'snow' },
    { arc: [0.63, 0.53, 0.14, 113, -10], width: 0.042, part: 'snow' },
    { arc: [0.77, 0.33, 0.17, 91, -40], width: 0.042, part: 'snow' },
    { arc: [0.87, 0.14, 0.1, 70, -50], width: 0.042, part: 'snow' },
    { arc: [0.59, 0.49, 0.08, 150, 0], width: 0.03, part: 'snow' },
    { arc: [0.74, 0.27, 0.09, 150, 0], width: 0.03, part: 'snow' },
    ball(0.64, 0.86, 0.035),
    ball(0.82, 0.74, 0.05),
    ball(0.94, 0.6, 0.032),
  ],
  motion: [
    { kind: 'bob', part: 'snow', seconds: 2, x: 0.02, y: -0.02 },
    { kind: 'bob', part: 'balls', seconds: 1.6, y: 0.03 },
  ],
};
