import type { Piece, Shape, XY } from './shape';

const TILT = (28 * Math.PI) / 180;
const [LONG, WIDE] = [0.27, 0.165];
/** A place on the ball: `along` it from the middle to the upper tip, and `across` to its upper side. */
const on = (along: number, across: number): XY => [
  0.5 + along * Math.cos(TILT) - across * Math.sin(TILT),
  0.27 + along * Math.sin(TILT) + across * Math.cos(TILT),
];
const oval = Array.from({ length: 41 }, (_, i): XY => on(LONG * Math.cos((i * Math.PI) / 20), WIDE * Math.sin((i * Math.PI) / 20)));
/** A band round one end, bulging towards the tip. */
const band = (sign: 1 | -1): Piece => ({
  line: [-1, -0.5, 0, 0.5, 1].map((s): XY => on(sign * (0.135 + 0.045 * (1 - s * s)), s * 0.135)),
  width: 0.024,
  part: 'ball',
});

export const rugbyBall: Shape = {
  id: 'rugby-ball',
  label: 'Rugby ball',
  family: 'good news',
  keywords: ['rugby', 'rugby ball', 'rugby match', 'rugby game', 'rugby practice', 'six nations', 'scrum half'],
  outline: [
    // The posts, with the ball in front of them.
    { line: [[0.13, 0.05], [0.13, 0.96]], width: 0.045 },
    { line: [[0.87, 0.05], [0.87, 0.96]], width: 0.045 },
    { line: [[0.13, 0.57], [0.87, 0.57]], width: 0.045 },
    { line: oval, width: 0.042, part: 'ball' },
    band(1),
    band(-1),
    { line: [on(-0.17, 0), on(0.17, 0)], width: 0.02, part: 'ball' },
  ],
  motion: { kind: 'bob', part: 'ball', seconds: 2.6, y: 0.035 },
};
