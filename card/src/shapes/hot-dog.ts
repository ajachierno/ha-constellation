import { rounded } from './draw';
import type { Shape, XY } from './shape';

const TILT = (24 * Math.PI) / 180;
/** Drawn level, then turned about the middle. */
const tilted = (line: readonly XY[]): XY[] =>
  line.map(([x, y]) => [
    0.5 + (x - 0.5) * Math.cos(TILT) - (y - 0.5) * Math.sin(TILT),
    0.5 + (x - 0.5) * Math.sin(TILT) + (y - 0.5) * Math.cos(TILT),
 ]);
const mustard = Array.from({ length: 49 }, (_, i): XY => [0.13 + (i / 48) * 0.74, 0.5 + 0.042 * Math.sin((i / 48) * Math.PI * 9)]);

export const hotDog: Shape = {
  id: 'hot-dog',
  label: 'Hot dog',
  family: 'home',
  keywords: ['hot dog', 'hot dogs', 'sausage', 'sausages'],
  outline: [
    { line: tilted(rounded(0.0, 0.405, 1, 0.595, 0.094)), width: 0.042 },
    { line: tilted(mustard), width: 0.034, weight: 1.2 },
    // The two halves of the bun.
    { line: tilted([[0.07, 0.61], [0.09, 0.67], [0.14, 0.72], [0.22, 0.745], [0.78, 0.745], [0.86, 0.72], [0.91, 0.67], [0.93, 0.61]]), width: 0.045 },
    { line: tilted([[0.07, 0.39], [0.09, 0.33], [0.14, 0.28], [0.22, 0.255], [0.78, 0.255], [0.86, 0.28], [0.91, 0.33], [0.93, 0.39]]), width: 0.045 },
 ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 11 },
};
