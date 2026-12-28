import { rounded } from './draw';
import type { Shape } from './shape';

export const pipe: Shape = {
  id: 'pipe',
  label: 'Pipe',
  family: 'home',
  keywords: ['pipes', 'plumbing', 'plumber', 'water pipe', 'water pipes', 'drain pipe', 'frozen pipes', 'burst pipe'],
  outline: [
    // A bend, with a collar at each joint.
    { line: rounded(0.03, 0.54, 0.12, 0.94, 0.02), width: 0.036 },
    { line: [[0.12, 0.86], [0.48, 0.86]], width: 0.045 },
    { arc: [0.48, 0.56, 0.3, 90, 0], width: 0.045 },
    { line: [[0.12, 0.62], [0.48, 0.62]], width: 0.045 },
    { arc: [0.48, 0.56, 0.06, 90, 0], width: 0.045 },
    { line: [[0.78, 0.56], [0.78, 0.36]], width: 0.045 },
    { line: [[0.54, 0.56], [0.54, 0.36]], width: 0.045 },
    { line: rounded(0.46, 0.27, 0.86, 0.36, 0.02), width: 0.036 },
    { line: [[0.36, 0.62], [0.36, 0.86]], width: 0.026 },
    { line: [[0.54, 0.5], [0.78, 0.5]], width: 0.026 },
    // A drip.
    { line: [[0.66, 0.21], [0.705, 0.12], [0.69, 0.06], [0.66, 0.045], [0.63, 0.06], [0.615, 0.12], [0.66, 0.21]], width: 0.03, weight: 1.3, part: 'drip' },
  ],
  motion: { kind: 'fall', parts: ['drip'], seconds: 1.8, distance: 0.1 },
};
