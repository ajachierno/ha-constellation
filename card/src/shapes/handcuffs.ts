import type { Piece, Shape, XY } from './shape';

const SLANT = Math.PI / 4;
/** A point on the slanting line through both cuffs: `along` it from the middle, and `off` to its left. */
const at = (along: number, off: number): XY => [
  0.5 + along * Math.cos(SLANT) - off * Math.sin(SLANT),
  0.5 + along * Math.sin(SLANT) + off * Math.cos(SLANT),
];

/** A link of the chain, `along` the line from the middle. */
const link = (along: number, half: number, wide: number): Piece => ({
  line: Array.from({ length: 19 }, (_, i) => at(along + half * Math.cos((i * Math.PI) / 9), wide * Math.sin((i * Math.PI) / 9))),
  width: 0.026,
  weight: 1.2,
});

/** A cuff at one end of the line, with its lock towards the chain. */
const cuff = (side: 1 | -1): Piece[] => [
  { arc: [...at(0.4 * side, 0), 0.185, 0, 360], width: 0.042 },
  { arc: [...at(0.4 * side, 0), 0.12, 0, 360], width: 0.024 },
  { line: [at(0.235 * side, 0.08), at(0.17 * side, 0.065), at(0.17 * side, -0.065), at(0.235 * side, -0.08)], width: 0.038 },
];

export const handcuffs: Shape = {
  id: 'handcuffs',
  label: 'Handcuffs',
  family: 'warning',
  keywords: ['handcuffs', 'handcuffed', 'arrested', 'under arrest', 'arrests', 'in custody', 'crime', 'crimes', 'criminal', 'criminals', 'suspect was', 'jail', 'prison'],
  outline: [...cuff(1), ...cuff(-1), link(-0.1, 0.065, 0.042), link(0, 0.065, 0.042), link(0.1, 0.065, 0.042)],
  motion: { kind: 'rock', seconds: 3, degrees: 8 },
};
