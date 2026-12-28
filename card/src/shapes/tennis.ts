import type { Piece, Shape, XY } from './shape';

const [LONG, WIDE, SLANT] = [0.33, 0.25, Math.SQRT1_2];
/** A place on the racket: `along` it from the middle of the strings to the tip, and `across`. */
const on = (along: number, across: number): XY => [0.36 - (along - across) * SLANT, 0.64 + (along + across) * SLANT];
const rim = Array.from({ length: 37 }, (_, i): XY => {
  const angle = (i * Math.PI) / 18;
  return on(LONG * Math.cos(angle), WIDE * Math.sin(angle));
});
const strings = [-0.15, -0.05, 0.05, 0.15].flatMap((off): Piece[] => {
  const long = LONG * Math.sqrt(1 - (off / WIDE) ** 2);
  const wide = WIDE * Math.sqrt(1 - ((off * 1.4) / LONG) ** 2);
  return [
    { line: [on(-long, off), on(long, off)], width: 0.012 },
    { line: [on(off * 1.4, -wide), on(off * 1.4, wide)], width: 0.012 },
  ];
});

export const tennis: Shape = {
  id: 'tennis',
  label: 'Tennis',
  family: 'good news',
  keywords: ['tennis', 'tennis match', 'tennis court', 'tennis ball', 'tennis racket', 'wimbledon', 'pickleball'],
  outline: [
    { line: rim, width: 0.042 },
    ...strings,
    // The throat and the grip.
    { line: [on(-0.29, 0.12), on(-0.45, 0), on(-0.29, -0.12)], width: 0.032 },
    { line: [on(-0.45, 0), on(-0.76, 0)], width: 0.07, weight: 1.6 },
    { arc: [0.83, 0.78, 0.11, 0, 360], width: 0.034, part: 'ball' },
    { arc: [0.94, 0.89, 0.12, 185, 265], width: 0.02, part: 'ball' },
  ],
  motion: [
    { kind: 'shift', part: 'ball', seconds: 1.8, x: -0.08, y: -0.04 },
    { kind: 'rock', seconds: 3.6, degrees: 6 },
  ],
};
