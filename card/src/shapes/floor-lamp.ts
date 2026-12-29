import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const floorLamp: Shape = {
  id: 'floor-lamp',
  label: 'Floor lamp',
  family: 'home',
  keywords: ['floor lamp', 'floor lamps', 'standing lamp', 'standing lamps', 'living room lamp', 'corner lamp'],
  outline: [
    // The shade.
    { line: [[0.37, 0.97], [0.63, 0.97], [0.76, 0.66], [0.24, 0.66], [0.37, 0.97]], width: 0.046 },
    { line: [[0.5, 0.66], [0.5, 0.07]], width: 0.042 },
    // Its foot.
    { line: [[0.3, 0.03], [0.7, 0.03], [0.62, 0.09], [0.38, 0.09], [0.3, 0.03]], width: 0.038 },
    // The cord to pull.
    { line: [[0.62, 0.66], [0.62, 0.52]], width: 0.02, part: 'cord' },
    { fill: disc(0.62, 0.5, 0.025), weight: 1.8, part: 'cord' },
    // Its light.
    ...mirrored([[0.22, 0.56], [0.12, 0.4]], { width: 0.036, part: 'light' }),
    ...mirrored([[0.33, 0.55], [0.28, 0.38]], { width: 0.036, part: 'light' }),
    ...mirrored([[0.2, 0.84], [0.07, 0.89]], { width: 0.036, part: 'light' }),
    ...mirrored([[0.15, 0.7], [0.02, 0.68]], { width: 0.036, part: 'light' }),
  ],
  motion: [
    { kind: 'bob', part: 'cord', seconds: 2.8, y: 0.02 },
    { kind: 'signal', parts: ['light'], seconds: 2.8, low: 0.2 },
  ],
};
