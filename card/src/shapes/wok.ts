import { disc } from './draw';
import type { Shape } from './shape';

export const wok: Shape = {
  id: 'wok',
  label: 'Wok',
  family: 'home',
  keywords: ['wok', 'woks', 'stir fry', 'stir fried', 'chow mein', 'chinese food', 'saute'],
  outline: [
    { line: [[0.02, 0.46], [0.72, 0.46]], width: 0.044 },
    { line: [[0.04, 0.46], [0.09, 0.33], [0.17, 0.22], [0.27, 0.16], [0.37, 0.14], [0.47, 0.16], [0.57, 0.22], [0.65, 0.33], [0.7, 0.46]], width: 0.048 },
    // The long handle.
    { line: [[0.69, 0.42], [0.94, 0.6], [0.98, 0.57], [0.97, 0.52], [0.68, 0.33]], width: 0.034 },
    // What is being tossed: a slice, a ring, a pea and a strip.
    { line: [[0.14, 0.58], [0.2, 0.7], [0.27, 0.59], [0.14, 0.58]], width: 0.028, part: 'left' },
    { arc: [0.38, 0.78, 0.065, 0, 360], width: 0.028, part: 'middle' },
    { fill: disc(0.37, 0.61, 0.025), part: 'middle' },
    { line: [[0.5, 0.58], [0.55, 0.65], [0.53, 0.71], [0.6, 0.77]], width: 0.032, part: 'right' },
  ],
  motion: [
    { kind: 'bob', part: 'left', seconds: 1.5, y: 0.045 },
    { kind: 'bob', part: 'middle', seconds: 1.2, y: 0.06 },
    { kind: 'bob', part: 'right', seconds: 1.8, y: 0.05 },
  ],
};
