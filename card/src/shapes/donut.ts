import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const icing = Array.from({ length: 73 }, (_, i): XY => around(MIDDLE, 0.335 + 0.026 * Math.sin((i / 72) * Math.PI * 14), i * 5));
const sprinkles = ([[15, 0.23, 60], [55, 0.27, 170], [95, 0.23, 20], [140, 0.26, 100], [180, 0.23, 150], [225, 0.27, 30], [265, 0.23, 120], [320, 0.26, 80]] as const).map(
  ([turn, radius, lean]): Piece => {
    const at = around(MIDDLE, radius, turn);
    return { line: [around(at, 0.026, lean), around(at, 0.026, lean + 180)], width: 0.026, weight: 1.3 };
  },
);

export const donut: Shape = {
  id: 'donut',
  label: 'Donut',
  family: 'home',
  keywords: ['donut', 'donuts', 'doughnut', 'doughnuts', 'bagel', 'bagels'],
  outline: [
    { arc: [...MIDDLE, 0.44, 0, 360], width: 0.045 },
    { arc: [...MIDDLE, 0.14, 0, 360], width: 0.042 },
    { line: icing, width: 0.03 },
    ...sprinkles,
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { '': 16 } },
};
