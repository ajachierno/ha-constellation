import type { Piece, Shape, XY } from './shape';

/** A point on the pin, which lies from bottom left to top right. */
const at = (along: number, across: number): XY => [
  0.5 + (along - across) * Math.SQRT1_2,
  0.5 + (along + across) * Math.SQRT1_2,
];
const handle = (side: number): Piece => ({
  line: [at(side * 0.33, 0.035), at(side * 0.4, 0.035), at(side * 0.44, 0.05), at(side * 0.56, 0.045), at(side * 0.59, 0), at(side * 0.56, -0.045), at(side * 0.44, -0.05), at(side * 0.4, -0.035), at(side * 0.33, -0.035)],
  width: 0.036,
});

export const rollingPin: Shape = {
  id: 'rolling-pin',
  label: 'Rolling pin',
  family: 'home',
  keywords: ['rolling pin', 'rolling pins', 'roll out the dough', 'roll the dough', 'cookie dough', 'pizza dough', 'pastry dough'],
  outline: [
    { line: [at(-0.31, 0.13), at(0.31, 0.13), at(0.33, 0.11), at(0.33, -0.11), at(0.31, -0.13), at(-0.31, -0.13), at(-0.33, -0.11), at(-0.33, 0.11), at(-0.31, 0.13)], width: 0.045 },
    handle(1),
    handle(-1),
    { line: [at(-0.22, 0.06), at(0.1, 0.06)], width: 0.024 },
    { line: [at(0.17, 0.06), at(0.23, 0.06)], width: 0.024 },
  ],
  motion: { kind: 'shift', seconds: 2.4, x: 0.05, y: -0.05 },
};
