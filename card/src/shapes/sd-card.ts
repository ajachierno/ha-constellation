import type { Piece, Shape } from './shape';

export const sdCard: Shape = {
  id: 'sd-card',
  label: 'Memory card',
  family: 'data',
  keywords: ['sd card', 'sd cards', 'micro sd', 'microsd', 'memory card', 'memory cards', 'camera card'],
  outline: [
    // One corner is cut off, so it only goes in one way.
    { line: [[0.18, 0.02], [0.82, 0.02], [0.86, 0.06], [0.86, 0.94], [0.82, 0.98], [0.38, 0.98], [0.14, 0.75], [0.14, 0.06], [0.18, 0.02]], width: 0.048 },
    ...[0.41, 0.52, 0.63, 0.74].map((x): Piece => ({ line: [[x, 0.71], [x, 0.87]], width: 0.05, weight: 1.3 })),
    { line: [[0.27, 0.14], [0.73, 0.14], [0.73, 0.54], [0.27, 0.54], [0.27, 0.14]], width: 0.032 },
    { line: [[0.36, 0.41], [0.64, 0.41]], width: 0.026 },
    { line: [[0.36, 0.28], [0.54, 0.28]], width: 0.026 },
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.02 },
};
