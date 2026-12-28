import type { Shape } from './shape';

export const cherry: Shape = {
  id: 'cherry',
  label: 'Cherries',
  family: 'home',
  keywords: ['cherry', 'cherries', 'cherry pie', 'berries', 'strawberry', 'strawberries', 'blueberries'],
  except: ['cherry pick', 'cherry picked', 'cherry picking'],
  outline: [
    { arc: [0.27, 0.26, 0.2, 0, 360], width: 0.045 },
    { arc: [0.73, 0.21, 0.17, 0, 360], width: 0.045 },
    // The stalks meet at the top, by a leaf.
    { line: [[0.28, 0.42], [0.32, 0.6], [0.41, 0.78], [0.54, 0.93]], width: 0.034 },
    { line: [[0.72, 0.35], [0.7, 0.55], [0.64, 0.74], [0.54, 0.93]], width: 0.034 },
    { line: [[0.54, 0.93], [0.66, 0.96], [0.79, 0.93], [0.89, 0.84], [0.94, 0.71], [0.81, 0.72], [0.69, 0.77], [0.6, 0.84], [0.54, 0.93]], width: 0.034 },
    { arc: [0.27, 0.26, 0.11, 110, 175], width: 0.026 },
    { arc: [0.73, 0.21, 0.09, 110, 175], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 12 },
};
