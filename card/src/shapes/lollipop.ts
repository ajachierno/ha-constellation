import { around } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.66];
const spiral = Array.from({ length: 76 }, (_, i) => around(MIDDLE, 0.015 + (i / 75) * 0.285, i * 12));

export const lollipop: Shape = {
  id: 'lollipop',
  label: 'Lollipop',
  family: 'good news',
  keywords: ['lollipop', 'lollipops', 'lolly', 'lollies'],
  outline: [
    { arc: [...MIDDLE, 0.31, 0, 360], width: 0.045 },
    { line: spiral, width: 0.036, part: 'swirl' },
    { line: [[0.5, 0.35], [0.5, 0.03]], width: 0.055 },
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { swirl: 7 } },
};
