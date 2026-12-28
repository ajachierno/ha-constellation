import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const ticks = Array.from({ length: 12 }, (_, i): Piece => ({
  line: [around(MIDDLE, i % 3 ? 0.375 : 0.33, i * 30), around(MIDDLE, 0.41, i * 30)],
  width: 0.02,
}));

export const clock: Shape = {
  id: 'clock',
  label: 'Clock',
  family: 'time',
  keywords: ['schedule', 'routine'],
  outline: [
    { arc: [...MIDDLE, 0.47, 0, 360], width: 0.035 },
    ...ticks,
    // Ten past ten.
    { line: [MIDDLE, [0.31, 0.61]], width: 0.05, weight: 1.6, part: 'hour' },
    { line: [MIDDLE, [0.777, 0.66]], width: 0.035, weight: 1.6, part: 'minute' },
  ],
  // Far too fast to pass for the time.
  motion: { kind: 'hands', pivot: MIDDLE, turns: { minute: 5, hour: 60 } },
};
