import { disc } from './draw';
import type { Shape, XY } from './shape';

const PIN = 0.72;
/** One side of the pin, from the top down, as distances from its middle. */
const SIDE: readonly XY[] = [[0, 0.97], [0.05, 0.955], [0.08, 0.91], [0.08, 0.85], [0.055, 0.76], [0.05, 0.68], [0.075, 0.58], [0.13, 0.45], [0.155, 0.33], [0.14, 0.2], [0.09, 0.05]];

export const bowling: Shape = {
  id: 'bowling',
  label: 'Bowling',
  family: 'good news',
  keywords: ['bowling', 'bowling alley', 'bowling ball', 'bowling night', 'bowling league'],
  outline: [
    { line: [...SIDE.map(([x, y]): XY => [PIN - x, y]).reverse(), ...SIDE.slice(1).map(([x, y]): XY => [PIN + x, y]), [PIN - 0.09, 0.05]], width: 0.042 },
    { line: [[PIN - 0.05, 0.74], [PIN + 0.05, 0.74]], width: 0.026 },
    { line: [[PIN - 0.05, 0.67], [PIN + 0.05, 0.67]], width: 0.026 },
    { arc: [0.28, 0.29, 0.24, 0, 360], width: 0.042, part: 'ball' },
    { fill: disc(0.24, 0.41, 0.026), weight: 2.4, part: 'ball' },
    { fill: disc(0.33, 0.41, 0.026), weight: 2.4, part: 'ball' },
    { fill: disc(0.3, 0.32, 0.03), weight: 2.4, part: 'ball' },
  ],
  motion: [
    { kind: 'hands', pivot: [0.28, 0.29], turns: { ball: 3 } },
    { kind: 'rock', seconds: 3, degrees: 3 },
  ],
};
