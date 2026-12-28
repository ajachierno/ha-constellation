import { around, disc } from './draw';
import type { Shape, XY } from './shape';

const HEAD: XY = [0.27, 0.27];
/** A streak of the tail, from the head's edge at `angle`, `long` up and to the right. */
const streak = (angle: number, long: number): XY[] => {
  const [x, y] = around(HEAD, 0.2, angle);
  return [[x, y], [x + long * Math.SQRT1_2, y + long * Math.SQRT1_2]];
};

export const comet: Shape = {
  id: 'comet',
  label: 'Comet',
  family: 'data',
  keywords: ['comet', 'comets', 'meteor', 'meteors', 'meteor shower', 'asteroid', 'asteroids'],
  outline: [
    { arc: [...HEAD, 0.2, 0, 360], width: 0.048 },
    { fill: disc(...HEAD, 0.09) },
    { line: streak(135, 0.62), width: 0.044, part: 'tail1' },
    { line: streak(90, 0.4), width: 0.034, part: 'tail2' },
    { line: streak(45, 0.72), width: 0.044, part: 'tail1' },
    { line: streak(0, 0.4), width: 0.034, part: 'tail2' },
    { line: streak(-45, 0.62), width: 0.044, part: 'tail1' },
  ],
  motion: [
    { kind: 'bob', seconds: 3, x: -0.03, y: -0.03 },
    { kind: 'signal', parts: ['tail1', 'tail2'], seconds: 1.4, low: 0.35 },
  ],
};
