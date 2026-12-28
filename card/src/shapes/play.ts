import type { Shape } from './shape';

export const play: Shape = {
  id: 'play',
  label: 'Play',
  family: 'media',
  keywords: ['video', 'videos'],
  outline: [
    { arc: [0.5, 0.5, 0.46, 0, 360], width: 0.045 },
    { fill: [[0.38, 0.28], [0.38, 0.72], [0.74, 0.5]], weight: 1.4 },
    { line: [[0.38, 0.28], [0.38, 0.72], [0.74, 0.5], [0.38, 0.28]], width: 0.02 },
  ],
  motion: { kind: 'pulse', seconds: 1.8, amount: 0.07 },
};
