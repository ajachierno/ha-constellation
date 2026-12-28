import type { Piece, Shape, XY } from './shape';

const [FOOT, TOP] = [0.04, 0.96];
/** How far the strands stand from the middle at height `y`: one and a half twists in all. */
const spread = (y: number) => 0.25 * Math.cos(((y - FOOT) / (TOP - FOOT)) * Math.PI * 3);
const strand = (side: 1 | -1): XY[] =>
  Array.from({ length: 47 }, (_, i): XY => {
    const y = FOOT + ((TOP - FOOT) * i) / 46;
    return [0.5 + side * spread(y), y];
  });
const rungs = [0.07, 0.28, 0.347, 0.414, 0.586, 0.653, 0.72, 0.93].map((y, i): Piece => ({
  line: [[0.5 - spread(y), y], [0.5 + spread(y), y]],
  width: 0.026,
  part: `rung${i + 1}`,
}));

export const dna: Shape = {
  id: 'dna',
  label: 'Dna',
  family: 'data',
  keywords: ['dna', 'genes', 'genetic', 'genetics', 'ancestry', 'genome'],
  weak: ['gene'],
  outline: [{ line: strand(1), width: 0.05 }, { line: strand(-1), width: 0.05 }, ...rungs],
  motion: [
    { kind: 'sway', seconds: 4, degrees: 40 },
    { kind: 'signal', parts: rungs.map(({ part }) => part!), seconds: 3.2, low: 0.35 },
  ],
};
