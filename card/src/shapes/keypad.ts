import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The figures one to nine, in a box one wide and two high. */
const FIGURES: XY[][] = [
  [[0.2, 1.6], [0.6, 2], [0.6, 0]],
  [[0, 1.6], [0.25, 2], [0.75, 2], [1, 1.6], [0.9, 1.1], [0, 0], [1, 0]],
  [[0, 2], [1, 2], [0.45, 1.2], [0.85, 1.05], [1, 0.6], [0.75, 0.1], [0.3, 0], [0, 0.25]],
  [[0.8, 0], [0.8, 2], [0, 0.6], [1.1, 0.6]],
  [[0.95, 2], [0.1, 2], [0.05, 1.15], [0.6, 1.25], [1, 0.9], [0.95, 0.3], [0.5, 0], [0, 0.15]],
  [[0.8, 2], [0.2, 1.2], [0, 0.6], [0.25, 0.05], [0.75, 0.05], [1, 0.55], [0.7, 1.05], [0.1, 0.9]],
  [[0, 2], [1, 2], [0.35, 0]],
  [[0.5, 1.1], [0.1, 1.5], [0.5, 2], [0.9, 1.5], [0.5, 1.1], [0, 0.55], [0.5, 0], [1, 0.55], [0.5, 1.1]],
  [[0.9, 1.1], [0.3, 0.95], [0, 1.45], [0.25, 1.95], [0.75, 1.95], [1, 1.4], [0.8, 0.8], [0.2, 0]],
];
/** Which row a figure is in is the part it lights with. */
const figures = FIGURES.map((figure, i): Piece => {
  const [left, foot] = [0.255 + (i % 3) * 0.205, 0.51 - Math.floor(i / 3) * 0.2];
  return { line: figure.map(([x, y]): XY => [left + x * 0.08, foot + y * 0.065]), width: 0.028, weight: 1.2, part: `row${Math.floor(i / 3) + 1}` };
});

export const keypad: Shape = {
  id: 'keypad',
  label: 'Door keypad',
  family: 'home',
  keywords: ['keypad', 'door keypad', 'alarm keypad', 'security keypad', 'entry keypad', 'keypads', 'door code', 'door codes', 'access code', 'entry code', 'gate code'],
  outline: [
    { line: rounded(0.14, 0.02, 0.86, 0.98, 0.08), width: 0.046 },
    // The code so far.
    { line: rounded(0.24, 0.72, 0.76, 0.89, 0.03), width: 0.032 },
    ...[0.335, 0.445, 0.555, 0.665].map((x): Piece => ({ fill: disc(x, 0.805, 0.025), weight: 1.8 })),
    ...figures,
  ],
  motion: { kind: 'signal', parts: ['row1', 'row2', 'row3'], seconds: 2.4, low: 0.35 },
};
