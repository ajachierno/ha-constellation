import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A leaf with its middle rib, growing from `base` towards `turn`. */
const leaf = (base: XY, turn: number, length: number, half: number): Piece[] => {
  const side = (way: number) =>
    Array.from({ length: 11 }, (_, i): XY => {
      const middle = around(base, (length * i) / 10, turn);
      return around(middle, way * half * Math.sin((i / 10) ** 0.8 * Math.PI), turn + 90);
    });
  return [
    { line: [...side(1), ...side(-1).reverse()], width: 0.036 },
    { line: [around(base, length * 0.1, turn), around(base, length * 0.75, turn)], width: 0.022 },
  ];
};

export const salad: Shape = {
  id: 'salad',
  label: 'Salad',
  family: 'home',
  keywords: ['salad', 'salads', 'caesar salad', 'side salad', 'salad dressing', 'lettuce', 'leafy greens', 'spinach', 'kale'],
  outline: [
    { line: [[0.04, 0.45], [0.96, 0.45]], width: 0.045 },
    { arc: [0.5, 0.45, 0.42, 180, 360], ry: 0.37, width: 0.045 },
    { line: [[0.34, 0.06], [0.66, 0.06]], width: 0.045 },
    ...leaf([0.22, 0.49], 122, 0.33, 0.08),
    ...leaf([0.37, 0.5], 96, 0.45, 0.095),
    ...leaf([0.55, 0.5], 66, 0.46, 0.095),
    // A slice of tomato over the rim.
    { arc: [0.79, 0.47, 0.13, 0, 180], width: 0.034 },
    { arc: [0.79, 0.47, 0.065, 0, 180], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
