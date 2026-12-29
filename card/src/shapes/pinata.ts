import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A row of cut paper from one side to the other. */
const fringe = (left: number, right: number, y: number, teeth: number): Piece => ({
  line: Array.from({ length: teeth * 2 + 1 }, (_, i): XY => [left + ((right - left) * i) / (teeth * 2), y - (i % 2 ? 0.05 : 0)]),
  width: 0.024,
});

export const pinata: Shape = {
  id: 'pinata',
  label: 'Pinata',
  family: 'good news',
  keywords: ['pinata', 'pinatas', 'piñata', 'piñatas', 'cinco de mayo', 'fiesta', 'fiestas'],
  outline: [
    // A paper donkey.
    {
      line: [
        ...[[0.14, 0.04], [0.29, 0.04], [0.29, 0.27], [0.5, 0.27], [0.5, 0.04], [0.65, 0.04], [0.65, 0.46], [0.71, 0.56]] as const,
        ...[[0.9, 0.5], [0.96, 0.62], [0.78, 0.76], [0.77, 0.93], [0.69, 0.8], [0.61, 0.93], [0.59, 0.77], [0.5, 0.56], [0.14, 0.56], [0.14, 0.04]] as const,
      ],
      width: 0.042,
    },
    { fill: disc(0.75, 0.67, 0.024), weight: 2.4 },
    { line: [[0.14, 0.54], [0.05, 0.46], [0.04, 0.33]], width: 0.04 },
    fringe(0.14, 0.62, 0.47, 6),
    fringe(0.14, 0.65, 0.36, 6),
    fringe(0.14, 0.29, 0.2, 2),
    fringe(0.5, 0.65, 0.2, 2),
    // The rope it hangs by.
    { line: [[0.34, 0.56], [0.34, 0.98]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 9 },
};
