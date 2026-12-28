import { disc } from './draw';
import type { Shape } from './shape';

export const snowman: Shape = {
  id: 'snowman',
  label: 'Snowman',
  family: 'weather',
  keywords: ['snowman', 'snowmen', 'build a snowman', 'snow day', 'snowball', 'snowballs'],
  outline: [
    { arc: [0.5, 0.25, 0.23, 0, 360], width: 0.046 },
    { arc: [0.5, 0.61, 0.155, 0, 360], width: 0.044 },
    // His hat.
    { line: [[0.29, 0.76], [0.71, 0.76]], width: 0.044 },
    { line: [[0.38, 0.77], [0.38, 0.97], [0.62, 0.97], [0.62, 0.77]], width: 0.042 },
    { fill: disc(0.445, 0.65, 0.022), weight: 2.5 },
    { fill: disc(0.555, 0.65, 0.022), weight: 2.5 },
    { line: [[0.49, 0.615], [0.6, 0.585], [0.49, 0.565]], width: 0.024 },
    { fill: disc(0.5, 0.35, 0.024), weight: 2.5 },
    { fill: disc(0.5, 0.24, 0.024), weight: 2.5 },
    // Sticks for arms.
    { line: [[0.31, 0.38], [0.08, 0.54]], width: 0.032 },
    { line: [[0.17, 0.48], [0.16, 0.6]], width: 0.026 },
    { line: [[0.69, 0.38], [0.92, 0.54]], width: 0.032 },
    { line: [[0.83, 0.48], [0.84, 0.6]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 7 },
};
