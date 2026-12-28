import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const scallops = [0.195, 0.5, 0.805].map((x): Piece => ({ arc: [x, 0.47, 0.1525, 180, 0], ry: 0.07, width: 0.036 }));

export const umbrella: Shape = {
  id: 'umbrella',
  label: 'Umbrella',
  family: 'weather',
  keywords: ['umbrella', 'umbrellas', 'raincoat', 'rain gear'],
  outline: [
    { arc: [0.5, 0.47, 0.4575, 0, 180], ry: 0.44, width: 0.048 },
    ...scallops,
    ...mirrored([[0.5, 0.91], [0.41, 0.8], [0.36, 0.64], [0.3475, 0.47]], { width: 0.026 }),
    { line: [[0.5, 0.91], [0.5, 0.98]], width: 0.04 },
    // The shaft and its hook.
    { line: [[0.5, 0.54], [0.5, 0.13]], width: 0.042 },
    { arc: [0.41, 0.13, 0.09, 0, -180], width: 0.042 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 9 },
};
