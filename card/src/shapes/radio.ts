import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const CONE: XY = [0.29, 0.3];

export const radio: Shape = {
  id: 'radio',
  label: 'Radio',
  family: 'media',
  keywords: ['the radio', 'radio station', 'radio stations', 'internet radio', 'fm radio', 'am radio', 'radio show', 'talk radio'],
  weak: ['radio'],
  outline: [
    { line: rounded(0.04, 0.06, 0.96, 0.64, 0.07), width: 0.045, weight: 1.2 },
    // The aerial.
    { line: [[0.2, 0.64], [0.8, 0.92]], width: 0.032 },
    { fill: disc(0.81, 0.925, 0.032), weight: 1.8 },
    { arc: [...CONE, 0.16, 0, 360], width: 0.034 },
    { arc: [...CONE, 0.09, 0, 360], width: 0.026, part: 'cone' },
    { fill: disc(...CONE, 0.035), weight: 1.8, part: 'cone' },
    // The dial with its needle, and two knobs.
    { line: rounded(0.54, 0.4, 0.88, 0.53, 0.02), width: 0.026 },
    { line: [[0.66, 0.42], [0.66, 0.51]], width: 0.03, part: 'needle' },
    ...[0.61, 0.81].map((x): Piece => ({ arc: [x, 0.23, 0.065, 0, 360], width: 0.03 })),
  ],
  motion: [
    { kind: 'pulse', part: 'cone', centre: CONE, seconds: 0.9, amount: 0.14 },
    { kind: 'shift', part: 'needle', seconds: 3.6, x: 0.13 },
  ],
};
