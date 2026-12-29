import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.47];
/** An edge of the disc of hot gas, which passes in front of the hole and sags by `low`. */
const edge = (low: number): XY[] =>
  Array.from({ length: 41 }, (_, i): XY => {
    const a = ((180 + i * 4.5) * Math.PI) / 180;
    return [MIDDLE[0] + 0.48 * Math.cos(a), MIDDLE[1] + low * Math.sin(a)];
  });

export const blackHole: Shape = {
  id: 'black-hole',
  label: 'Black hole',
  family: 'data',
  keywords: ['black hole', 'black holes', 'event horizon', 'supermassive', 'singularity', 'wormhole', 'wormholes'],
  outline: [
    // The hole, with the disc across it.
    { arc: [...MIDDLE, 0.19, 4, 176], width: 0.028 },
    { arc: [...MIDDLE, 0.19, 216, 324], width: 0.028 },
    // Light from the far side of the disc, bent up over the hole and under it.
    { arc: [...MIDDLE, 0.29, 3, 177], width: 0.04, part: 'glow' },
    { arc: [...MIDDLE, 0.37, 3, 177], width: 0.048, part: 'glow' },
    { arc: [...MIDDLE, 0.28, 206, 334], width: 0.036, part: 'glow' },
    { line: edge(0.015), width: 0.03 },
    { line: edge(0.09), width: 0.04 },
  ],
  motion: [
    { kind: 'rock', seconds: 6, degrees: 7 },
    { kind: 'pulse', seconds: 3, amount: 0.05, part: 'glow', centre: MIDDLE },
  ],
};
