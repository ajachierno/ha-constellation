import { disc } from './draw';
import type { Shape } from './shape';

export const smile: Shape = {
  id: 'smile',
  label: 'Smile',
  family: 'good news',
  keywords: ['glad to hear', 'happy to hear', "that's great", "that's wonderful", 'so happy for you', 'smile', 'smiling'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.045 },
    { fill: disc(0.34, 0.61, 0.055), weight: 2 },
    { fill: disc(0.66, 0.61, 0.055), weight: 2 },
    { arc: [0.5, 0.47, 0.25, 195, 345], width: 0.045, weight: 1.3 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 10 },
};
