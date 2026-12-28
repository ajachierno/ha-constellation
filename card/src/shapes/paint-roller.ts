import { rounded } from './draw';
import type { Shape } from './shape';

export const paintRoller: Shape = {
  id: 'paint-roller',
  label: 'Paint roller',
  family: 'tools',
  keywords: ['paint roller', 'paint the walls', 'paint the room', 'repaint', 'repainting', 'fresh coat', 'coat of paint', 'renovation', 'renovations'],
  outline: [
    { line: rounded(0.05, 0.7, 0.79, 0.96, 0.05), width: 0.045 },
    { line: [[0.16, 0.83], [0.44, 0.83]], width: 0.022 },
    // The wire, round the end of the roller and back under the middle.
    { line: [[0.79, 0.83], [0.95, 0.83], [0.95, 0.54], [0.45, 0.54], [0.45, 0.4]], width: 0.04 },
    { line: rounded(0.37, 0.03, 0.53, 0.4, 0.05), width: 0.045 },
  ],
  motion: { kind: 'bob', seconds: 2.6, y: 0.06 },
};
