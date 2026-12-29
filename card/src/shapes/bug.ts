import { mirrored } from './draw';
import type { Shape } from './shape';

export const bug: Shape = {
  id: 'bug',
  label: 'Software bug',
  family: 'warning',
  keywords: ['software bug', 'software bugs', 'bug fix', 'bug fixes', 'bug report', 'bug reports', 'debug', 'debugging', 'glitch', 'glitches'],
  weak: ['bug', 'bugs'],
  except: ['bug spray', 'bed bugs'],
  outline: [
    // A long square-shouldered body, with a cross on its back for the fault.
    { line: [[0.27, 0.62], [0.27, 0.27], [0.33, 0.14], [0.43, 0.06], [0.57, 0.06], [0.67, 0.14], [0.73, 0.27], [0.73, 0.62], [0.27, 0.62]], width: 0.046 },
    { arc: [0.5, 0.65, 0.17, 0, 180], ry: 0.16, width: 0.042 },
    { line: [[0.39, 0.24], [0.61, 0.46]], width: 0.05, weight: 1.3, part: 'cross' },
    { line: [[0.39, 0.46], [0.61, 0.24]], width: 0.05, weight: 1.3, part: 'cross' },
    ...mirrored([[0.41, 0.81], [0.31, 0.96]], { width: 0.032 }),
    ...mirrored([[0.26, 0.56], [0.1, 0.64], [0.1, 0.79]], { width: 0.036 }),
    ...mirrored([[0.26, 0.38], [0.03, 0.38]], { width: 0.036 }),
    ...mirrored([[0.28, 0.22], [0.1, 0.16], [0.1, 0.02]], { width: 0.036 }),
  ],
  motion: { kind: 'signal', parts: ['cross'], seconds: 1.8, low: 0.2 },
};
