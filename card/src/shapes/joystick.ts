import { rounded } from './draw';
import type { Shape } from './shape';

export const joystick: Shape = {
  id: 'joystick',
  label: 'Joystick',
  family: 'media',
  keywords: ['joystick', 'joysticks', 'arcade', 'arcades', 'arcade game', 'arcade games', 'pinball', 'high score', 'high scores', 'retro games'],
  outline: [
    // The box.
    { line: rounded(0.05, 0.05, 0.95, 0.32, 0.06), width: 0.046 },
    { line: [[0.09, 0.14], [0.91, 0.14]], width: 0.022 },
    // The collar, then the stick with its ball.
    { arc: [0.38, 0.32, 0.17, 0, 180], ry: 0.1, width: 0.038 },
    { line: [[0.355, 0.42], [0.355, 0.64]], width: 0.028, part: 'stick' },
    { line: [[0.405, 0.42], [0.405, 0.64]], width: 0.028, part: 'stick' },
    { arc: [0.38, 0.79, 0.15, 0, 360], width: 0.044, weight: 1.2, part: 'stick' },
    { arc: [0.38, 0.79, 0.085, 100, 170], width: 0.026, part: 'stick' },
    // The fire button.
    { line: [[0.66, 0.32], [0.66, 0.4], [0.86, 0.4], [0.86, 0.32]], width: 0.036 },
  ],
  motion: { kind: 'bob', part: 'stick', seconds: 1.8, x: 0.035 },
};
