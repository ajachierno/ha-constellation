import type { Piece, Shape, XY } from './shape';

const TILT = (38 * Math.PI) / 180;
const [LONG, WIDE] = [0.53, 0.29];
/** A place on the ball: `along` it from the middle to the upper tip, and `across` to its upper side. */
const on = (along: number, across: number): XY => [
  0.5 + along * Math.cos(TILT) - across * Math.sin(TILT),
  0.5 + along * Math.sin(TILT) + across * Math.cos(TILT),
];
/** How far the side is from the long axis there. */
const reach = (along: number) => WIDE * (1 - (along / LONG) ** 2);
const side = (sign: 1 | -1): Piece => ({
  line: Array.from({ length: 25 }, (_, i): XY => {
    const along = LONG * (i / 12 - 1);
    return on(along, sign * reach(along));
  }),
  width: 0.045,
});
const stripe = (along: number): Piece => ({
  line: [-1, -0.5, 0, 0.5, 1].map((s): XY => on(along + Math.sign(along) * 0.035 * (1 - s * s), s * reach(along))),
  width: 0.032,
});

export const americanFootball: Shape = {
  id: 'american-football',
  label: 'American football',
  family: 'good news',
  keywords: ['american football', 'football game', 'football games', 'football season', 'fantasy football', 'touchdown', 'touchdowns', 'super bowl', 'quarterback', 'nfl'],
  outline: [
    side(1),
    side(-1),
    stripe(-0.33),
    stripe(0.33),
    // The laces.
    { line: [on(-0.19, 0.03), on(0.19, 0.03)], width: 0.028 },
    ...[-0.135, -0.045, 0.045, 0.135].map((along): Piece => ({ line: [on(along, -0.035), on(along, 0.095)], width: 0.028 })),
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 12 },
};
