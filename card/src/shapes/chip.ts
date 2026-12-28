import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const pins = [0.32, 0.44, 0.56, 0.68].flatMap((at): Piece[] => [
  { line: [[at, 0.8], [at, 0.95]], width: 0.036, part: 'top' },
  { line: [[0.8, at], [0.95, at]], width: 0.036, part: 'right' },
  { line: [[at, 0.2], [at, 0.05]], width: 0.036, part: 'bottom' },
  { line: [[0.2, at], [0.05, at]], width: 0.036, part: 'left' },
]);

export const chip: Shape = {
  id: 'chip',
  label: 'Computer chip',
  family: 'data',
  keywords: ['processor', 'processors', 'microchip', 'computer chip', 'graphics card', 'gpu', 'firmware', 'esp32'],
  outline: [
    { line: rounded(0.2, 0.2, 0.8, 0.8, 0.05), width: 0.045 },
    { line: rounded(0.35, 0.35, 0.65, 0.65, 0.03), width: 0.03 },
    ...pins,
  ],
  motion: { kind: 'signal', parts: ['top', 'right', 'bottom', 'left'], seconds: 2.4, low: 0.25 },
};
