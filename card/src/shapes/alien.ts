import { mirrored } from './draw';
import type { Shape, XY } from './shape';

const EYE: readonly XY[] = [[0.18, 0.6], [0.24, 0.61], [0.33, 0.57], [0.41, 0.49], [0.44, 0.4], [0.38, 0.38], [0.29, 0.41], [0.21, 0.49], [0.18, 0.6]];

export const alien: Shape = {
  id: 'alien',
  label: 'Alien',
  family: 'travel',
  keywords: ['space alien', 'space aliens', 'little green man', 'little green men', 'alien life', 'alien invasion', 'alien abduction', 'take me to your leader', 'area 51', 'area fifty-one', 'roswell'],
  outline: [
    ...mirrored([[0.5, 0.96], [0.36, 0.94], [0.23, 0.87], [0.14, 0.75], [0.12, 0.6], [0.15, 0.45], [0.22, 0.31], [0.32, 0.17], [0.41, 0.07], [0.5, 0.04]], { width: 0.048 }),
    // Big slanted eyes.
    ...mirrored(EYE, { width: 0.03 }),
    { fill: EYE, weight: 0.7 },
    { fill: EYE.map(([x, y]): XY => [1 - x, y]), weight: 0.7 },
    ...mirrored([[0.475, 0.32], [0.47, 0.29]], { width: 0.024, weight: 1.6 }),
    { line: [[0.42, 0.19], [0.5, 0.17], [0.58, 0.19]], width: 0.03 },
  ],
  motion: [
    { kind: 'sway', seconds: 4, degrees: 28 },
    { kind: 'bob', seconds: 2.8, y: 0.025 },
  ],
};
