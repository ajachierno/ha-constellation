import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = (55 * Math.PI) / 180;
/** A place on the board: `along` it from the middle to the upper tip, and `across` to its left. */
const on = (along: number, across: number): XY => [
  0.5 + along * Math.cos(TILT) - across * Math.sin(TILT),
  0.5 + along * Math.sin(TILT) + across * Math.cos(TILT),
];
/** Half of the board's edge, round one end, drawn in at the waist. */
const end = (sign: 1 | -1): XY[] => [
  on(0, sign * 0.125),
  on(sign * 0.18, sign * 0.13),
  ...Array.from({ length: 13 }, (_, i): XY => {
    const a = ((90 - i * 15) * Math.PI) / 180;
    return on(sign * (0.34 + 0.16 * Math.cos(a)), sign * 0.145 * Math.sin(a));
  }),
  on(sign * 0.18, -sign * 0.13),
  on(0, -sign * 0.125),
];
/** One binding: a foot plate across the board with two straps. */
const binding = (at: number): Piece[] => [
  { line: [on(at - 0.055, -0.17), on(at + 0.055, -0.17), on(at + 0.055, 0.17), on(at - 0.055, 0.17), on(at - 0.055, -0.17)], width: 0.034 },
  { line: [on(at - 0.055, 0.05), on(at + 0.055, 0.05)], width: 0.03 },
  { line: [on(at - 0.055, -0.06), on(at + 0.055, -0.06)], width: 0.03 },
];
const flake = (x: number, y: number, part: string): Piece[] =>
  [30, 90, 150].map((turn): Piece => ({ line: [around([x, y], 0.07, turn), around([x, y], 0.07, turn + 180)], width: 0.02, part }));

export const snowboard: Shape = {
  id: 'snowboard',
  label: 'Snowboard',
  family: 'good news',
  keywords: ['snowboards', 'snowboarder', 'snowboarders', 'snowboard lesson', 'snowboard lessons', 'snowboard boots', 'half pipe', 'halfpipe'],
  outline: [
    { line: end(1), width: 0.045 },
    { line: end(-1), width: 0.045 },
    ...binding(0.17),
    ...binding(-0.17),
    ...flake(0.17, 0.78, 'flake1'),
    ...flake(0.86, 0.36, 'flake2'),
  ],
  motion: [
    { kind: 'rock', seconds: 3, degrees: 8 },
    { kind: 'fall', parts: ['flake1', 'flake2'], seconds: 2.6, distance: 0.08 },
  ],
};
