import type { Piece, Shape, XY } from './shape';

const HALF = Math.SQRT1_2;
/** A point `along` the syringe from its middle, towards the plunger, and `across` it. */
const at = (along: number, across: number): XY => [0.5 + (along - across) * HALF, 0.5 + (along + across) * HALF];
const marks = [-0.17, -0.07, 0.03].map((along): Piece => ({ line: [at(along, 0.12), at(along, 0.04)], width: 0.024 }));

export const syringe: Shape = {
  id: 'syringe',
  label: 'Syringe',
  family: 'home',
  keywords: ['vaccine', 'vaccines', 'vaccination', 'flu shot', 'booster shot', 'insulin', 'injection', 'syringe'],
  outline: [
    { line: [at(-0.28, -0.12), at(0.22, -0.12), at(0.22, 0.12), at(-0.28, 0.12), at(-0.28, -0.12)], width: 0.042 },
    { line: [at(0.22, -0.19), at(0.22, 0.19)], width: 0.045 },
    { line: [at(-0.28, -0.05), at(-0.36, -0.04), at(-0.36, 0.04), at(-0.28, 0.05)], width: 0.03 },
    { line: [at(-0.36, 0), at(-0.63, 0)], width: 0.024, weight: 1.4 },
    ...marks,
    { line: [at(0.12, -0.11), at(0.12, 0.11)], width: 0.045, part: 'plunger' },
    { line: [at(0.12, 0), at(0.5, 0)], width: 0.042, part: 'plunger' },
    { line: [at(0.5, -0.12), at(0.5, 0.12)], width: 0.05, part: 'plunger' },
  ],
  motion: { kind: 'shift', part: 'plunger', seconds: 3.4, x: -0.13, y: -0.13 },
};
