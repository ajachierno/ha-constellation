import type { Shape } from './shape';

export const poolBall: Shape = {
  id: 'pool-ball',
  label: 'Eight ball',
  family: 'good news',
  keywords: ['eight ball', '8 ball', 'magic eight ball', 'billiards', 'snooker', 'pool table', 'game of pool', 'pool hall', 'cue ball', 'pool cue'],
  outline: [
    { arc: [0.5, 0.5, 0.46, 0, 360], width: 0.05 },
    { arc: [0.5, 0.53, 0.24, 0, 360], width: 0.036 },
    // The eight.
    { arc: [0.5, 0.602, 0.062, 0, 360], width: 0.036, weight: 1.3 },
    { arc: [0.5, 0.455, 0.08, 0, 360], width: 0.036, weight: 1.3 },
    // Light on its side.
    { arc: [0.5, 0.5, 0.36, 128, 168], width: 0.032 },
    { arc: [0.5, 0.5, 0.36, 292, 332], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 16 },
};
