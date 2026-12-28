import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.42];
const ticks = Array.from({ length: 8 }, (_, i): Piece => ({
  line: [around(MIDDLE, i % 2 ? 0.29 : 0.26, i * 45), around(MIDDLE, 0.32, i * 45)],
  width: 0.026,
}));

export const stopwatch: Shape = {
  id: 'stopwatch',
  label: 'Stopwatch',
  family: 'time',
  keywords: ['stopwatch', 'stop watch', 'lap time', 'lap times', 'personal best', 'split time'],
  weak: ['elapsed', 'lap'],
  outline: [
    { arc: [...MIDDLE, 0.39, 0, 360], width: 0.05 },
    ...ticks,
    // The button on top, and the small one at its side.
    { line: [[0.5, 0.82], [0.5, 0.93]], width: 0.06 },
    { line: [[0.39, 0.955], [0.61, 0.955]], width: 0.06, weight: 1.3 },
    { line: [around(MIDDLE, 0.4, 48), around(MIDDLE, 0.49, 48)], width: 0.06 },
    { line: [MIDDLE, around(MIDDLE, 0.25, 60)], width: 0.04, weight: 1.8, part: 'hand' },
    { fill: disc(...MIDDLE, 0.035), weight: 2 },
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { hand: 3 } },
};
