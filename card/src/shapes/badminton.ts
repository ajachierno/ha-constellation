import type { Piece, Shape, XY } from './shape';

/** A place on the shuttlecock: `up` from the end of the cork, and `side` of the middle. */
const at = (up: number, side: number): XY => [0.1 + (up + side) * Math.SQRT1_2, 0.1 + (up - side) * Math.SQRT1_2];
const FEATHERS = [-1, -0.5, 0, 0.5, 1];
/** How far up the end of a feather is, further in the middle. */
const tip = (side: number) => 0.96 - 0.1 * side * side;
const band = (up: number, half: number): Piece => ({
  line: [-1, -0.5, 0, 0.5, 1].map((s): XY => at(up + 0.03 * (1 - s * s), s * half)),
  width: 0.024,
});
// The feathers end in a scalloped edge.
const edge = [-0.75, -0.25, 0.25, 0.75].flatMap((mid): XY[] =>
  [-1, -0.6, 0, 0.6, 1].map((s): XY => at(tip(mid + s * 0.25) + 0.05 * (1 - s * s), (mid + s * 0.25) * 0.31)),
);

export const badminton: Shape = {
  id: 'badminton',
  label: 'Badminton shuttlecock',
  family: 'good news',
  keywords: ['badminton', 'shuttlecock', 'shuttlecocks', 'badminton net', 'badminton court', 'badminton racket'],
  outline: [
    // The cork.
    { line: [at(0.24, -0.115), ...[-90, -60, -30, 0, 30, 60, 90].map((turn): XY => {
      const angle = (turn * Math.PI) / 180;
      return at(0.12 - 0.13 * Math.cos(angle), 0.115 * Math.sin(angle));
    }), at(0.24, 0.115), at(0.24, -0.115)], width: 0.044, weight: 1.2 },
    ...FEATHERS.map((s): Piece => ({ line: [at(0.24, s * 0.1), at(tip(s), s * 0.31)], width: Math.abs(s) === 1 ? 0.04 : 0.026 })),
    { line: edge, width: 0.036 },
    band(0.43, 0.158),
    band(0.58, 0.208),
  ],
  motion: [
    { kind: 'rock', seconds: 2.6, degrees: 12 },
    { kind: 'bob', seconds: 2.6, y: 0.03 },
  ],
};
