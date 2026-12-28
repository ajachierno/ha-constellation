import { mirrored } from './draw';
import type { Shape } from './shape';

export const wineGlass: Shape = {
  id: 'wine-glass',
  label: 'Wine glass',
  family: 'good news',
  keywords: ['wine', 'wines', 'wine glass', 'glass of wine', 'bottle of wine', 'red wine', 'white wine', 'champagne', 'prosecco'],
  outline: [
    { arc: [0.5, 0.92, 0.2, 0, 360], ry: 0.035, width: 0.028 },
    ...mirrored([[0.3, 0.92], [0.265, 0.81], [0.25, 0.69]], { width: 0.042 }),
    { arc: [0.5, 0.69, 0.25, 180, 360], ry: 0.27, width: 0.042 },
    // The wine.
    { arc: [0.5, 0.7, 0.245, 0, 360], ry: 0.04, width: 0.028 },
    { line: [[0.5, 0.42], [0.5, 0.1]], width: 0.04 },
    { arc: [0.5, 0.08, 0.22, 0, 360], ry: 0.04, width: 0.034 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 11 },
};
