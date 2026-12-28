import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const speaker: Shape = {
  id: 'speaker',
  label: 'Speaker',
  family: 'media',
  keywords: ['speaker', 'speakers', 'media player'],
  weak: ['volume'],
  outline: [
    { line: rounded(0.2, 0.02, 0.8, 0.98, 0.06), width: 0.045 },
    { arc: [0.5, 0.79, 0.1, 0, 360], width: 0.032 },
    { fill: disc(0.5, 0.79, 0.035), weight: 2 },
    { arc: [0.5, 0.36, 0.215, 0, 360], width: 0.03 },
    // The cone, which beats.
    { arc: [0.5, 0.36, 0.145, 0, 360], width: 0.028, part: 'cone' },
    { fill: disc(0.5, 0.36, 0.07), weight: 1.8, part: 'cone' },
  ],
  motion: { kind: 'pulse', seconds: 0.9, amount: 0.14, part: 'cone', centre: [0.5, 0.36] },
};
