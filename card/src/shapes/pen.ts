import type { Piece, Shape, XY } from './shape';

const LEAN = (54 * Math.PI) / 180;
/** A place on the pen: `up` from its point, and `side` to the right of it. */
const at = (up: number, side: number): XY => [
  0.42 + up * Math.cos(LEAN) + side * Math.sin(LEAN),
  0.14 + up * Math.sin(LEAN) - side * Math.cos(LEAN),
];
const WIDE = 0.062;

/** A ballpoint pen, with a clip and a button to click. */
export const pen: Shape = {
  id: 'pen',
  label: 'Pen',
  family: 'tools',
  keywords: ['pen', 'pens', 'ballpoint', 'ballpoint pen', 'ink pen', 'fountain pen'],
  except: ['pen pal', 'pen pals', 'pig pen', 'play pen', 'pen name', 'insulin pen', 'epi pen'],
  outline: [
    { line: [at(0.2, -WIDE), at(0.8, -WIDE), at(0.8, WIDE), at(0.2, WIDE), at(0.2, -WIDE)], width: 0.04, weight: 1.2, part: 'pen' },
    // The metal tip.
    { line: [at(0.2, -WIDE), at(0.05, -0.016), at(0, 0), at(0.05, 0.016), at(0.2, WIDE)], width: 0.034, part: 'pen' },
    // The grip.
    ...[0.26, 0.31, 0.36].map((up): Piece => ({ line: [at(up, -WIDE), at(up, WIDE)], width: 0.02, part: 'pen' })),
    // The button and the clip.
    { line: [at(0.8, -0.03), at(0.92, -0.03), at(0.92, 0.03), at(0.8, 0.03)], width: 0.032, part: 'pen' },
    { line: [at(0.76, -WIDE), at(0.76, -0.125), at(0.47, -0.125), at(0.47, -0.095)], width: 0.03, part: 'pen' },
    // What it has written.
    {
      line: [[0.04, 0.1], [0.1, 0.25], [0.14, 0.25], [0.11, 0.1], [0.17, 0.18], [0.21, 0.18], [0.2, 0.1], [0.26, 0.18], [0.3, 0.17], [0.29, 0.1], [0.35, 0.16], [0.36, 0.1], [0.42, 0.13]],
      width: 0.026,
    },
  ],
  motion: { kind: 'bob', part: 'pen', seconds: 1.5, x: 0.018, y: 0.01 },
};
