import type { Shape, XY } from './shape';

/** A point `along` the head, up and to the right, and `out` along the handle, down and to the right. */
const at = (along: number, out: number): XY => [0.36 + (along + out) * Math.SQRT1_2, 0.66 + (along - out) * Math.SQRT1_2];
const box = (from: number, to: number, half: number): XY[] => [at(from, -half), at(to, -half), at(to, half), at(from, half), at(from, -half)];

export const gavel: Shape = {
  id: 'gavel',
  label: 'Gavel',
  family: 'data',
  keywords: ['gavel', 'court', 'courtroom', 'verdict', 'auction', 'auctions', 'sentenced', 'ruled that'],
  except: ['basketball court', 'food court', 'tennis courts', 'basketball courts'],
  outline: [
    { line: box(-0.18, 0.18, 0.12), width: 0.042 },
    { line: box(-0.27, -0.18, 0.155), width: 0.04 },
    { line: box(0.18, 0.27, 0.155), width: 0.04 },
    { line: [at(-0.035, 0.12), at(-0.035, 0.76), at(0.035, 0.76), at(0.035, 0.12)], width: 0.038 },
    // The block it comes down on.
    { line: [[0.12, 0.13], [0.12, 0.21], [0.48, 0.21], [0.48, 0.13]], width: 0.038 },
    { line: [[0.05, 0.04], [0.05, 0.13], [0.55, 0.13], [0.55, 0.04], [0.05, 0.04]], width: 0.038 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 9 },
};
