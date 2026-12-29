import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const astronaut: Shape = {
  id: 'astronaut',
  label: 'Astronaut',
  family: 'travel',
  keywords: ['astronaut', 'astronauts', 'cosmonaut', 'spacesuit', 'space suit', 'spacewalk', 'space walk', 'moon landing', 'nasa'],
  outline: [
    // The helmet, open at the neck, and the visor.
    { arc: [0.5, 0.61, 0.35, -58, 238], width: 0.046 },
    { line: rounded(0.25, 0.45, 0.75, 0.8, 0.16), width: 0.038 },
    { arc: [0.41, 0.66, 0.09, 95, 175], width: 0.028, weight: 1.3 },
    // The earpieces.
    ...mirrored([[0.15, 0.7], [0.08, 0.7], [0.08, 0.52], [0.15, 0.52]], { width: 0.036 }),
    // The collar and the shoulders.
    { line: rounded(0.27, 0.22, 0.73, 0.31, 0.04), width: 0.036 },
    ...mirrored([[0.27, 0.25], [0.16, 0.21], [0.09, 0.13], [0.07, 0.03]], { width: 0.042 }),
    { line: [[0.38, 0.04], [0.38, 0.14], [0.62, 0.14], [0.62, 0.04]], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 4.6, degrees: 6 },
};
