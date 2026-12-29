import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

const BARS = 6;
/** The bars get shorter from left to right. */
const bars = Array.from({ length: BARS }, (_, i) => ({ x: 0.115 + i * 0.154, half: 0.31 - i * 0.034, part: `bar-${i}` }));

export const xylophone: Shape = {
  id: 'xylophone',
  label: 'Xylophone',
  family: 'media',
  keywords: ['xylophone', 'xylophones', 'marimba', 'glockenspiel', 'vibraphone', 'steel drums'],
  outline: [
    ...bars.map(({ x, half, part }): Piece => ({ line: rounded(x - 0.055, 0.36 - half, x + 0.055, 0.36 + half, 0.025), width: 0.034, part })),
    // The rails, between the bars.
    ...bars.slice(1).flatMap(({ x }, i): Piece[] => {
      const rise = 0.17 - i * 0.02;
      return [
        { line: [[x - 0.099, 0.36 + rise], [x - 0.055, 0.36 + rise]], width: 0.034, weight: 1.3 },
        { line: [[x - 0.099, 0.36 - rise], [x - 0.055, 0.36 - rise]], width: 0.034, weight: 1.3 },
      ];
    }),
    // The mallets.
    { line: [[0.63, 0.97], [0.46, 0.75]], width: 0.034, part: 'left' },
    { fill: disc(0.44, 0.725, 0.045), weight: 1.4, part: 'left' },
    { line: [[0.96, 0.9], [0.76, 0.71]], width: 0.034, part: 'right' },
    { fill: disc(0.735, 0.685, 0.045), weight: 1.4, part: 'right' },
  ],
  motion: [
    { kind: 'bob', part: 'left', seconds: 0.9, y: 0.02 },
    { kind: 'bob', part: 'right', seconds: 1.2, y: 0.02 },
  ],
};
