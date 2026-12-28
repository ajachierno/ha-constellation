import type { Shape } from './shape';

export const iceCream: Shape = {
  id: 'ice-cream',
  label: 'Ice cream',
  family: 'good news',
  keywords: ['ice creams', 'ice cream cone', 'some ice cream', 'the ice cream', 'scoop of ice cream', 'gelato', 'sundae', 'popsicle', 'popsicles'],
  outline: [
    { line: [[0.25, 0.49], [0.5, 0.03], [0.75, 0.49]], width: 0.045 },
    // The waffle of the cone.
    { line: [[0.33, 0.36], [0.57, 0.48]], width: 0.022 },
    { line: [[0.41, 0.21], [0.7, 0.4]], width: 0.022 },
    { line: [[0.67, 0.36], [0.43, 0.48]], width: 0.022 },
    { line: [[0.59, 0.21], [0.3, 0.4]], width: 0.022 },
    // The scoop, its ruffled foot, and a shine on it.
    { arc: [0.5, 0.67, 0.28, -14, 194], width: 0.045 },
    { arc: [0.255, 0.555, 0.065, 110, 330], width: 0.038 },
    { arc: [0.41, 0.545, 0.085, 200, 340], width: 0.038 },
    { arc: [0.58, 0.545, 0.085, 200, 340], width: 0.038 },
    { arc: [0.745, 0.555, 0.065, 210, 430], width: 0.038 },
    { arc: [0.5, 0.67, 0.18, 110, 165], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 11 },
};
