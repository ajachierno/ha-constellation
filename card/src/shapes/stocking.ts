import { rounded } from './draw';
import type { Shape } from './shape';

export const stocking: Shape = {
  id: 'stocking',
  label: 'Christmas stocking',
  family: 'home',
  keywords: ['stocking', 'stockings', 'christmas stocking', 'christmas stockings', 'stocking stuffer', 'stocking stuffers'],
  except: ['stocking up', 'stocking shelves', 'stocking the', 'compression stockings'],
  outline: [
    // The cuff, and the loop it hangs from.
    { line: rounded(0.13, 0.72, 0.65, 0.89, 0.04), width: 0.042 },
    { arc: [0.19, 0.93, 0.045, -40, 220], width: 0.026 },
    {
      line: [
        ...[[0.19, 0.72], [0.19, 0.42], [0.16, 0.3], [0.13, 0.2], [0.15, 0.1], [0.24, 0.045], [0.4, 0.04], [0.7, 0.04]] as const,
        ...[[0.82, 0.07], [0.885, 0.15], [0.88, 0.25], [0.82, 0.32], [0.72, 0.36], [0.63, 0.41], [0.59, 0.49], [0.59, 0.72]] as const,
      ],
      width: 0.045,
    },
    // The heel and the toe.
    { line: [[0.17, 0.33], [0.29, 0.29], [0.35, 0.19], [0.34, 0.04]], width: 0.028 },
    { line: [[0.72, 0.36], [0.65, 0.27], [0.63, 0.15], [0.66, 0.04]], width: 0.028 },
    // A knitted band.
    { line: [[0.19, 0.53], [0.257, 0.6], [0.323, 0.53], [0.39, 0.6], [0.457, 0.53], [0.523, 0.6], [0.59, 0.53]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 7 },
};
