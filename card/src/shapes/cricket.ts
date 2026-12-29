import type { Shape, XY } from './shape';

/** A place on the bat: `up` from its toe towards the handle, and `side` to the right of the middle. */
const at = (up: number, side: number): XY => [0.15 + (up + side) * Math.SQRT1_2, 0.15 + (up - side) * Math.SQRT1_2];

export const cricket: Shape = {
  id: 'cricket',
  label: 'Cricket bat and ball',
  family: 'good news',
  keywords: ['cricket', 'cricket match', 'cricket bat', 'cricket ball', 'cricket score', 'test match', 'wicket', 'wickets'],
  except: ['cricket chirping', 'cricket sound', 'cricket noise'],
  outline: [
    // The blade, with its shoulders and its rounded toe.
    {
      line: [at(0.69, 0.035), at(0.63, 0.1), at(0.03, 0.115), at(-0.02, 0.08), at(-0.04, 0), at(-0.02, -0.08), at(0.03, -0.115), at(0.63, -0.1), at(0.69, -0.035)],
      width: 0.042,
    },
    // The handle, spliced into the blade.
    { line: [at(0.52, 0), at(0.69, 0.035), at(1.08, 0.035), at(1.08, -0.035), at(0.69, -0.035), at(0.52, 0)], width: 0.034 },
    ...[0.8, 0.88, 0.96].map((up) => ({ line: [at(up - 0.02, -0.035), at(up + 0.02, 0.035)], width: 0.022 })),
    // The ball and its seam.
    { arc: [0.76, 0.24, 0.17, 0, 360], width: 0.04, part: 'ball' },
    { arc: [0.6, 0.4, 0.2, -80, -10], width: 0.02, part: 'ball' },
    { arc: [0.6, 0.4, 0.25, -78, -12], width: 0.02, part: 'ball' },
  ],
  motion: [
    { kind: 'shift', part: 'ball', seconds: 1.8, x: 0.04, y: -0.03 },
    { kind: 'rock', seconds: 3.4, degrees: 6 },
  ],
};
