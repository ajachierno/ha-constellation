import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

const sockets = [0.35, 0.59, 0.83];

export const powerStrip: Shape = {
  id: 'power-strip',
  label: 'Power strip',
  family: 'home',
  keywords: ['power strip', 'power strips', 'surge protector', 'surge protectors', 'extension cord', 'extension cords'],
  outline: [
    { line: rounded(0.03, 0.08, 0.97, 0.5, 0.07), width: 0.045 },
    ...sockets.flatMap((x, i): Piece[] => [
      { line: rounded(x - 0.09, 0.15, x + 0.09, 0.43, 0.04), width: 0.022 },
      { line: [[x - 0.035, 0.3], [x - 0.035, 0.37]], width: 0.034, weight: 1.3, part: `socket${i + 1}` },
      { line: [[x + 0.035, 0.3], [x + 0.035, 0.37]], width: 0.034, weight: 1.3, part: `socket${i + 1}` },
      { fill: disc(x, 0.215, 0.028), part: `socket${i + 1}` },
    ]),
    // The switch.
    { line: rounded(0.1, 0.19, 0.185, 0.39, 0.02), width: 0.028 },
    // The cord, up and over to its plug.
    { line: [[0.15, 0.5], [0.15, 0.66]], width: 0.036 },
    { arc: [0.27, 0.66, 0.12, 180, 90], width: 0.036 },
    { line: [[0.27, 0.78], [0.56, 0.78]], width: 0.036 },
    { line: [[0.56, 0.74], [0.63, 0.68], [0.76, 0.68], [0.76, 0.88], [0.63, 0.88], [0.56, 0.82], [0.56, 0.74]], width: 0.036 },
    { line: [[0.76, 0.735], [0.88, 0.735]], width: 0.032 },
    { line: [[0.76, 0.825], [0.88, 0.825]], width: 0.032 },
  ],
  motion: { kind: 'signal', parts: sockets.map((_, i) => `socket${i + 1}`), seconds: 2.4, low: 0.3 },
};
