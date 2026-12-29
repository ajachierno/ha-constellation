import type { Shape } from './shape';

export const printer3d: Shape = {
  id: '3d-printer',
  label: 'Three d printer',
  family: 'tools',
  keywords: ['3d printer', '3d printers', '3d print', '3d prints', '3d printed', '3d printing', 'printer filament', 'print bed'],
  outline: [
    // The frame and the base it stands on.
    { line: [[0.1, 0.17], [0.1, 0.96], [0.9, 0.96], [0.9, 0.17]], width: 0.045 },
    { line: [[0.03, 0.04], [0.97, 0.04], [0.97, 0.17], [0.03, 0.17], [0.03, 0.04]], width: 0.042 },
    { line: [[0.1, 0.8], [0.9, 0.8]], width: 0.028 },
    // The head that runs along the rail, and its nozzle.
    { line: [[0.38, 0.88], [0.62, 0.88], [0.62, 0.71], [0.55, 0.71], [0.5, 0.62], [0.45, 0.71], [0.38, 0.71], [0.38, 0.88]], width: 0.036, weight: 1.3, part: 'head' },
    // The cube on the bed.
    { line: [[0.5, 0.21], [0.32, 0.29], [0.32, 0.47], [0.5, 0.55], [0.68, 0.47], [0.68, 0.29], [0.5, 0.21]], width: 0.034 },
    { line: [[0.32, 0.47], [0.5, 0.39], [0.68, 0.47]], width: 0.03 },
    { line: [[0.5, 0.39], [0.5, 0.21]], width: 0.03 },
  ],
  motion: { kind: 'bob', part: 'head', seconds: 2.2, x: 0.17 },
};
