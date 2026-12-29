import { disc } from './draw';
import type { Shape } from './shape';

export const magicLamp: Shape = {
  id: 'magic-lamp',
  label: 'Magic lamp',
  family: 'good news',
  keywords: ['magic lamp', 'magic lamps', 'genie', 'genies', 'genie in a bottle', 'three wishes', 'your wish is my command', 'wish granted', 'arabian nights'],
  outline: [
    // The body and its spout.
    {
      line: [
        [0.04, 0.55], [0.13, 0.42], [0.22, 0.31], [0.33, 0.23], [0.46, 0.19], [0.6, 0.2], [0.71, 0.27], [0.76, 0.37],
        [0.71, 0.45], [0.55, 0.47], [0.36, 0.45], [0.26, 0.46], [0.18, 0.53], [0.12, 0.59], [0.04, 0.55],
      ],
      width: 0.046,
      weight: 1.2,
    },
    { arc: [0.54, 0.46, 0.14, 0, 180], ry: 0.12, width: 0.036 },
    { fill: disc(0.54, 0.62, 0.035), weight: 1.5 },
    // The handle.
    { line: [[0.72, 0.44], [0.8, 0.54], [0.91, 0.54], [0.96, 0.44], [0.91, 0.33], [0.82, 0.27], [0.71, 0.27]], width: 0.04 },
    { line: [[0.45, 0.19], [0.42, 0.11], [0.33, 0.06], [0.71, 0.06], [0.62, 0.11], [0.59, 0.19]], width: 0.04 },
    // Smoke, with something stirring in it.
    {
      line: [[0.09, 0.65], [0.05, 0.73], [0.08, 0.81], [0.17, 0.84], [0.26, 0.79], [0.35, 0.74], [0.45, 0.77], [0.48, 0.86], [0.42, 0.94], [0.33, 0.93], [0.31, 0.86], [0.37, 0.84]],
      width: 0.034,
      part: 'smoke',
    },
  ],
  motion: [
    { kind: 'pulse', part: 'smoke', centre: [0.09, 0.62], seconds: 2.6, amount: 0.09 },
    { kind: 'rock', seconds: 3.6, degrees: 5 },
  ],
};
