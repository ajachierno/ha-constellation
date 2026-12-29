import type { Piece, Shape } from './shape';

const lace = (x: number, y: number): Piece => ({ line: [[x - 0.13, y + 0.01], [x + 0.01, y - 0.02]], width: 0.022 });

export const iceSkate: Shape = {
  id: 'ice-skate',
  label: 'Ice skate',
  family: 'good news',
  keywords: ['ice skate', 'ice skates', 'ice skating', 'ice skater', 'ice rink', 'skating rink', 'figure skating', 'figure skater', 'speed skating'],
  outline: [
    // The boot.
    {
      line: [
        [0.17, 0.94], [0.5, 0.94], [0.51, 0.74], [0.55, 0.6], [0.64, 0.52], [0.79, 0.46], [0.88, 0.39], [0.9, 0.29],
        [0.14, 0.29], [0.13, 0.42], [0.18, 0.56], [0.2, 0.7], [0.17, 0.94],
      ],
      width: 0.045,
    },
    { line: [[0.18, 0.84], [0.5, 0.84]], width: 0.026 },
    lace(0.51, 0.75),
    lace(0.53, 0.66),
    lace(0.58, 0.57),
    // The blade and what holds it.
    { line: [[0.21, 0.29], [0.25, 0.12]], width: 0.034 },
    { line: [[0.36, 0.29], [0.33, 0.12]], width: 0.034 },
    { line: [[0.64, 0.29], [0.66, 0.12]], width: 0.034 },
    { line: [[0.8, 0.29], [0.76, 0.12]], width: 0.034 },
    { line: [[0.07, 0.09], [0.1, 0.12], [0.88, 0.12], [0.95, 0.16], [0.97, 0.23]], width: 0.034 },
    { line: [[0.07, 0.09], [0.11, 0.06], [0.88, 0.06], [0.96, 0.11], [0.97, 0.23]], width: 0.03 },
  ],
  motion: [
    { kind: 'shift', seconds: 2.8, x: 0.025 },
    { kind: 'rock', seconds: 2.8, degrees: 7 },
  ],
};
