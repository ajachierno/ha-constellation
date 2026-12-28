import { disc } from './draw';
import type { Marks } from './marks';
import type { Piece, Shape, XY } from './shape';

const LOOP = 3;
/** The hook it hangs from. */
const HOOK: XY = [0.5, 0.95];
/** Side to side, less each time, and still. */
const ring = (by: number, late = 0): Marks =>
  [[0.2, 0], [0.45, by], [0.85, -by], [1.25, by * 0.7], [1.65, -by * 0.45], [2.05, by * 0.2], [2.4, 0]].map(([at, turn]) => [at! + late, turn!] as const);
const arcs = ([[18, 52], [128, 162]] as const).map(([from, to]): Piece => ({ arc: [0.5, 0.52, 0.43, from, to], width: 0.03, part: 'sound' }));

export const doorbell: Shape = {
  id: 'doorbell',
  label: 'Doorbell',
  family: 'home',
  keywords: ['doorbell', 'doorbells', 'someone at the door', 'someone is at the door'],
  outline: [
    { arc: [0.5, 0.91, 0.045, 0, 360], width: 0.028, part: 'bell' },
    {
      line: [[0.5, 0.86], [0.4, 0.83], [0.33, 0.75], [0.3, 0.62], [0.28, 0.44], [0.24, 0.34], [0.17, 0.26], [0.83, 0.26], [0.76, 0.34], [0.72, 0.44], [0.7, 0.62], [0.67, 0.75], [0.6, 0.83], [0.5, 0.86]],
      width: 0.05,
      part: 'bell',
    },
    { fill: disc(0.5, 0.15, 0.075), weight: 1.8, part: 'clapper' },
    ...arcs,
  ],
  motion: {
    kind: 'acts',
    seconds: LOOP,
    acts: {
      bell: { turn: ring(13), pivot: HOOK },
      // It swings further than the bell, and a moment behind it.
      clapper: { turn: ring(18, 0.1), pivot: HOOK },
      sound: { glow: [[0, 0.15], [0.3, 0.15], [0.6, 1], [1.5, 1], [2.4, 0.15]] },
    },
  },
};
