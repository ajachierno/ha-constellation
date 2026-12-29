import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

/** A small quaver with its head at x and y. */
const quaver = (x: number, y: number, part: string): Piece[] => [
  { fill: disc(x, y, 0.05), weight: 1.3, part },
  { line: [[x + 0.045, y], [x + 0.045, y + 0.23], [x + 0.14, y + 0.15]], width: 0.03, part },
];

export const harmonica: Shape = {
  id: 'harmonica',
  label: 'Harmonica',
  family: 'media',
  keywords: ['harmonica', 'harmonicas', 'harmonica player', 'mouth organ', 'blues music', 'blues band', 'kazoo'],
  outline: [
    // The cover above, the comb with its holes, and the cover below.
    { line: [[0.09, 0.4], [0.13, 0.51], [0.87, 0.51], [0.91, 0.4]], width: 0.04 },
    { line: rounded(0.03, 0.22, 0.97, 0.4, 0.03), width: 0.042 },
    { line: [[0.09, 0.22], [0.13, 0.11], [0.87, 0.11], [0.91, 0.22]], width: 0.04 },
    ...Array.from({ length: 7 }, (_, i): Piece => {
      const x = 0.14 + i * 0.12;
      return { line: [[x - 0.03, 0.27], [x + 0.03, 0.27], [x + 0.03, 0.35], [x - 0.03, 0.35], [x - 0.03, 0.27]], width: 0.024 };
    }),
    { line: [[0.28, 0.455], [0.72, 0.455]], width: 0.022 },
    ...quaver(0.28, 0.65, 'low'),
    ...quaver(0.62, 0.71, 'high'),
  ],
  motion: [
    { kind: 'bob', part: 'low', seconds: 1.7, y: 0.035 },
    { kind: 'bob', part: 'high', seconds: 2.3, y: 0.035 },
  ],
};
