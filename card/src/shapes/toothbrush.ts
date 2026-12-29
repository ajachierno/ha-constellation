import type { Piece, Shape, XY } from './shape';

/** Drawn lying level about the middle, then tilted. */
const TILT = (35 * Math.PI) / 180;
const tilted = (points: readonly XY[]): XY[] =>
  points.map(([x, y]): XY => [
    0.53 + x * Math.cos(TILT) - y * Math.sin(TILT),
    0.45 + x * Math.sin(TILT) + y * Math.cos(TILT),
  ]);

const bristles = [0.2, 0.255, 0.31, 0.365, 0.42].map((x): Piece => ({
  line: tilted([[x, 0.04], [x, 0.17]]),
  width: 0.03,
}));

/** Three round dabs on a flat base. */
const PASTE: XY[] = [
  ...Array.from({ length: 37 }, (_, i): XY => [0.18 + (i / 36) * 0.27, 0.205 + 0.075 * Math.abs(Math.sin((i / 12) * Math.PI))]),
  [0.18, 0.205],
];

export const toothbrush: Shape = {
  id: 'toothbrush',
  label: 'Toothbrush',
  family: 'home',
  keywords: ['toothbrush', 'toothbrushes', 'electric toothbrush', 'toothpaste', 'brush your teeth', 'brush their teeth', 'brushing your teeth', 'brushed your teeth', 'brush teeth', 'floss', 'flossing', 'mouthwash'],
  outline: [
    // Handle, neck and head in one.
    {
      line: tilted([
        [-0.5, 0], [-0.48, 0.045], [-0.12, 0.055], [0.02, 0.025], [0.16, 0.035], [0.45, 0.035], [0.48, 0], [0.45, -0.035],
        [0.16, -0.035], [0.02, -0.025], [-0.12, -0.055], [-0.48, -0.045], [-0.5, 0],
      ]),
      width: 0.036,
    },
    { line: tilted([[-0.4, 0], [-0.18, 0]]), width: 0.03 },
    ...bristles,
    // Toothpaste.
    { line: tilted(PASTE), width: 0.034 },
  ],
  motion: { kind: 'shift', seconds: 1.6, x: 0.04, y: 0.028 },
};
