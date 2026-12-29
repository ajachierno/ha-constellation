import type { Shape, XY } from './shape';

const LEAN = (128 * Math.PI) / 180;
/** A place on the crayon: `up` from its point, and `side` to the right of it. */
const at = (up: number, side: number): XY => [
  0.8 + up * Math.cos(LEAN) + side * Math.sin(LEAN),
  0.2 + up * Math.sin(LEAN) - side * Math.cos(LEAN),
];
const WIDE = 0.115;
/** A wavy band across the wrapper. */
const wave = (up: number): XY[] => [-1, -0.5, 0, 0.5, 1].map((s, i) => at(up + (i % 2 ? 0.035 : 0), s * WIDE));

/** A wax crayon in its paper wrapper, over a scribble. */
export const crayon: Shape = {
  id: 'crayon',
  label: 'Crayon',
  family: 'home',
  keywords: ['crayon', 'crayons', 'box of crayons', 'coloring book', 'coloring books', 'colouring book', 'coloring page', 'coloring pages', 'coloring in'],
  outline: [
    // The wrapper.
    { line: [at(0.24, -WIDE), at(0.78, -WIDE), at(0.78, WIDE), at(0.24, WIDE), at(0.24, -WIDE)], width: 0.045, weight: 1.2, part: 'crayon' },
    { line: wave(0.3), width: 0.026, part: 'crayon' },
    { line: wave(0.68), width: 0.026, part: 'crayon' },
    { line: Array.from({ length: 13 }, (_, i) => at(0.505 + 0.1 * Math.cos((i * Math.PI) / 6), 0.055 * Math.sin((i * Math.PI) / 6))), width: 0.024, part: 'crayon' },
    // The blunt wax point, and the wax at the other end.
    { line: [at(0.24, -0.085), at(0.04, -0.04), at(0, -0.02), at(0, 0.02), at(0.04, 0.04), at(0.24, 0.085)], width: 0.038, part: 'crayon' },
    { line: [at(0.78, -0.085), at(0.85, -0.085), at(0.85, 0.085), at(0.78, 0.085)], width: 0.034, part: 'crayon' },
    // The scribble.
    { line: [[0.05, 0.1], [0.16, 0.3], [0.15, 0.08], [0.28, 0.28], [0.27, 0.07], [0.4, 0.25], [0.4, 0.07], [0.53, 0.2], [0.54, 0.07], [0.66, 0.16], [0.68, 0.08], [0.8, 0.17]], width: 0.036 },
  ],
  motion: { kind: 'bob', part: 'crayon', seconds: 1.3, x: 0.025, y: 0.01 },
};
