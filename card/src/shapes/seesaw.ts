import type { Piece, Shape, XY } from './shape';

const TILT = (13 * Math.PI) / 180;
/** A place on the plank: `along` it from the pivot, and `up` from it. */
const on = (along: number, up: number): XY => [
  0.5 + along * Math.cos(TILT) - up * Math.sin(TILT),
  0.38 + along * Math.sin(TILT) + up * Math.cos(TILT),
];
/** Someone sitting at one end, holding the handle. */
const rider = (sign: 1 | -1): Piece[] => [
  { line: [on(sign * 0.2, 0), on(sign * 0.2, 0.13)], width: 0.032 },
  { arc: [...on(sign * 0.345, 0.35), 0.068, 0, 360], width: 0.036 },
  { line: [on(sign * 0.365, 0.03), on(sign * 0.345, 0.27)], width: 0.05 },
  { line: [on(sign * 0.345, 0.21), on(sign * 0.2, 0.13)], width: 0.03 },
  { line: [on(sign * 0.365, 0.04), on(sign * 0.25, 0.03), on(sign * 0.23, -0.1)], width: 0.032 },
];

export const seesaw: Shape = {
  id: 'seesaw',
  label: 'Seesaw',
  family: 'good news',
  keywords: ['seesaw', 'seesaws', 'see-saw', 'teeter-totter', 'teeter-totters'],
  outline: [
    { line: [on(-0.48, 0), on(0.48, 0)], width: 0.052 },
    { line: [[0.5, 0.36], [0.37, 0.1], [0.63, 0.1], [0.5, 0.36]], width: 0.044 },
    { line: [[0.05, 0.1], [0.95, 0.1]], width: 0.024 },
    ...rider(1),
    ...rider(-1),
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 9 },
};
