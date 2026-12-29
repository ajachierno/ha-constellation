import { rounded } from './draw';
import type { Shape } from './shape';

export const sprayBottle: Shape = {
  id: 'spray-bottle',
  label: 'Spray bottle',
  family: 'home',
  keywords: ['spray bottle', 'spray bottles', 'cleaning spray', 'glass cleaner', 'window cleaner', 'cleaning supplies', 'cleaning products'],
  outline: [
    // The head, its nozzle to the left.
    { line: [[0.36, 0.95], [0.76, 0.95], [0.84, 0.87], [0.76, 0.77], [0.54, 0.77], [0.52, 0.84], [0.36, 0.84], [0.36, 0.95]], width: 0.04 },
    { line: [[0.52, 0.82], [0.46, 0.74], [0.45, 0.66], [0.47, 0.6]], width: 0.04, part: 'trigger' },
    { line: [[0.57, 0.77], [0.57, 0.65], [0.46, 0.53], [0.42, 0.44], [0.42, 0.09], [0.46, 0.04], [0.88, 0.04], [0.92, 0.09], [0.92, 0.44], [0.88, 0.53], [0.74, 0.65], [0.74, 0.77]], width: 0.045 },
    { line: [[0.57, 0.68], [0.74, 0.68]], width: 0.026 },
    { line: rounded(0.51, 0.14, 0.83, 0.38, 0.03), width: 0.026 },
    // The spray.
    { line: [[0.29, 0.9], [0.07, 0.9]], width: 0.026, part: 'spray' },
    { line: [[0.29, 0.94], [0.08, 0.98]], width: 0.026, part: 'spray' },
    { line: [[0.29, 0.86], [0.08, 0.79]], width: 0.026, part: 'spray' },
  ],
  motion: [
    { kind: 'signal', parts: ['spray'], seconds: 2.2, low: 0.15 },
    { kind: 'bob', part: 'trigger', seconds: 2.2, x: 0.012 },
  ],
};
