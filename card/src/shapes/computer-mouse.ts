import { rounded } from './draw';
import type { Shape } from './shape';

export const computerMouse: Shape = {
  id: 'computer-mouse',
  label: 'Computer mouse',
  family: 'data',
  keywords: ['computer mouse', 'wireless mouse', 'mouse pointer', 'mouse cursor', 'mouse button', 'trackpad'],
  outline: [
    { arc: [0.5, 0.47, 0.26, 0, 180], ry: 0.27, width: 0.045 },
    { line: [[0.24, 0.47], [0.24, 0.31]], width: 0.045 },
    { arc: [0.5, 0.31, 0.26, 180, 360], ry: 0.27, width: 0.045 },
    { line: [[0.76, 0.31], [0.76, 0.47]], width: 0.045 },
    // The two buttons, with the wheel between them.
    { line: [[0.24, 0.43], [0.76, 0.43]], width: 0.032 },
    { line: [[0.5, 0.74], [0.5, 0.67]], width: 0.028 },
    { line: rounded(0.46, 0.51, 0.54, 0.67, 0.035), width: 0.028, weight: 1.4 },
    // The cable.
    { arc: [0.6, 0.74, 0.1, 180, 90], width: 0.036 },
    { arc: [0.6, 0.94, 0.1, 270, 360], width: 0.036 },
  ],
  motion: [
    { kind: 'bob', seconds: 3.2, x: 0.07 },
    { kind: 'bob', seconds: 4.8, y: 0.03 },
  ],
};
