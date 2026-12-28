import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HEAD: XY = [0.5, 0.68];
const petals = Array.from({ length: 6 }, (_, i): Piece => {
  const angle = 90 + i * 60;
  return { arc: [...around(HEAD, 0.185, angle), 0.092, angle - 150, angle + 150], width: 0.04 };
});

export const flower: Shape = {
  id: 'flower',
  label: 'Flower',
  family: 'home',
  keywords: ['flower', 'flowers', 'bouquet', 'roses', 'tulips', 'in bloom', 'pollen'],
  weak: ['spring', 'bloom'],
  outline: [
    ...petals,
    { arc: [...HEAD, 0.07, 0, 360], width: 0.035 },
    { fill: disc(...HEAD, 0.04) },
    { line: [[0.5, 0.4], [0.5, 0.03]], width: 0.042 },
    // Two leaves on the stem.
    { line: [[0.5, 0.1], [0.62, 0.13], [0.73, 0.21], [0.79, 0.32], [0.66, 0.3], [0.56, 0.22], [0.5, 0.1]], width: 0.032 },
    { line: [[0.5, 0.06], [0.38, 0.08], [0.27, 0.15], [0.21, 0.26], [0.34, 0.25], [0.44, 0.18], [0.5, 0.06]], width: 0.032 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 7 },
};
