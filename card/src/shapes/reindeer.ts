import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const reindeer: Shape = {
  id: 'reindeer',
  label: 'Reindeer',
  family: 'good news',
  keywords: ['reindeer', "santa's reindeer", 'flying reindeer', 'eight reindeer', 'reindeer games', 'reindeers', 'reindeer antlers'],
  outline: [
    // The face.
    ...mirrored([[0.5, 0.59], [0.41, 0.58], [0.35, 0.52], [0.34, 0.42], [0.38, 0.28], [0.39, 0.15], [0.43, 0.07], [0.5, 0.04]], { width: 0.045 }),
    ...mirrored([[0.36, 0.53], [0.24, 0.55], [0.14, 0.48], [0.22, 0.42], [0.34, 0.44]], { width: 0.036 }),
    { fill: disc(0.43, 0.4, 0.026), weight: 2.2 },
    { fill: disc(0.57, 0.4, 0.026), weight: 2.2 },
    { fill: disc(0.5, 0.17, 0.06), weight: 1.4, part: 'nose' },
    // The antlers, each with three points.
    ...mirrored([[0.43, 0.58], [0.38, 0.68], [0.25, 0.74], [0.14, 0.82], [0.1, 0.96]], { width: 0.04 }),
    ...mirrored([[0.38, 0.68], [0.36, 0.8], [0.39, 0.91]], { width: 0.036 }),
    ...mirrored([[0.25, 0.74], [0.23, 0.85], [0.26, 0.96]], { width: 0.036 }),
    ...mirrored([[0.2, 0.775], [0.1, 0.74], [0.03, 0.77]], { width: 0.036 }),
  ],
  motion: [
    { kind: 'rock', seconds: 3.4, degrees: 6 },
    { kind: 'pulse', part: 'nose', centre: [0.5, 0.17], seconds: 1.6, amount: 0.12 },
  ],
};
