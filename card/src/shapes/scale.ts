import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const DIAL: XY = [0.5, 0.33];
const ticks = Array.from({ length: 8 }, (_, i): Piece => ({
  line: [around(DIAL, 0.14, i * 45), around(DIAL, 0.175, i * 45)],
  width: 0.02,
}));

/** A kitchen scale: a pan on top and a round dial. */
export const scale: Shape = {
  id: 'scale',
  label: 'Scale',
  family: 'home',
  keywords: ['kitchen scale', 'bathroom scale', 'smart scale', 'your weight', 'body weight', 'weigh', 'weighs', 'weighed'],
  weak: ['scale', 'weight', 'pounds'],
  outline: [
    // The pan.
    { line: [[0.08, 0.94], [0.92, 0.94]], width: 0.045 },
    { line: [[0.08, 0.94], [0.16, 0.82], [0.28, 0.76], [0.72, 0.76], [0.84, 0.82], [0.92, 0.94]], width: 0.042 },
    { line: [[0.5, 0.76], [0.5, 0.65]], width: 0.06 },
    { line: [[0.27, 0.64], [0.73, 0.64], [0.86, 0.05], [0.14, 0.05], [0.27, 0.64]], width: 0.045 },
    { arc: [...DIAL, 0.2, 0, 360], width: 0.032 },
    ...ticks,
    { line: [DIAL, around(DIAL, 0.14, 60)], width: 0.034, weight: 1.6, part: 'needle' },
    { fill: disc(...DIAL, 0.028), weight: 1.6 },
  ],
  motion: { kind: 'hands', pivot: DIAL, turns: { needle: 4 } },
};
