import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const pillow: Shape = {
  id: 'pillow',
  label: 'Pillow',
  family: 'home',
  keywords: ['pillows', 'pillow', 'pillowcase', 'pillowcases', 'throw pillow', 'throw pillows', 'cushion', 'cushions', 'pillow fight', 'fluff the pillows'],
  except: ['cushion the blow', 'financial cushion', 'cash cushion'],
  outline: [
    // Plump in the middle and pinched at the corners.
    {
      line: [
        [0.04, 0.86], [0.13, 0.83], [0.3, 0.84], [0.5, 0.85], [0.7, 0.84], [0.87, 0.83], [0.96, 0.86],
        [0.93, 0.77], [0.93, 0.64], [0.94, 0.5], [0.93, 0.36], [0.93, 0.23], [0.96, 0.14],
        [0.87, 0.17], [0.7, 0.16], [0.5, 0.15], [0.3, 0.16], [0.13, 0.17], [0.04, 0.14],
        [0.07, 0.23], [0.07, 0.36], [0.06, 0.5], [0.07, 0.64], [0.07, 0.77], [0.04, 0.86],
      ],
      width: 0.045,
    },
    // Creases that run in from the corners.
    ...mirrored([[0.14, 0.76], [0.21, 0.72], [0.27, 0.66]], { width: 0.026 }),
    ...mirrored([[0.14, 0.24], [0.21, 0.28], [0.27, 0.34]], { width: 0.026 }),
    // The button, and the cloth it pulls in.
    { arc: [0.5, 0.5, 0.05, 0, 360], width: 0.03 },
    { fill: disc(0.5, 0.5, 0.022), weight: 1.5 },
    ...mirrored([[0.43, 0.54], [0.36, 0.59]], { width: 0.024 }),
    ...mirrored([[0.43, 0.46], [0.36, 0.41]], { width: 0.024 }),
    { line: [[0.5, 0.58], [0.5, 0.66]], width: 0.024 },
    { line: [[0.5, 0.42], [0.5, 0.34]], width: 0.024 },
  ],
  motion: { kind: 'pulse', seconds: 3.8, amount: 0.045 },
  depth: 0.18,
};
