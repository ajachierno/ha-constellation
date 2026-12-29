import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const ROOT: XY = [0.5, 0.38];
/** A broad leaf on a stalk, `turn` degrees round from the right, and its middle rib. */
const leaf = (turn: number, stalk: number, long: number, wide: number): Piece[] => {
  const place = ([along, off]: XY): XY => {
    const [x, y] = around(ROOT, stalk + along * long, turn);
    const [dx, dy] = around([0, 0], off * wide, turn + 90);
    return [x + dx, y + dy];
  };
  const edge: XY[] = [[0, 0], [0.12, 0.75], [0.35, 1], [0.62, 0.8], [0.85, 0.35], [1, 0], [0.85, -0.35], [0.62, -0.8], [0.35, -1], [0.12, -0.75], [0, 0]];
  return [
    { line: edge.map(place), width: 0.034, part: 'leaves' },
    { line: [ROOT, place([0.75, 0])], width: 0.022, part: 'leaves' },
  ];
};

export const houseplant: Shape = {
  id: 'houseplant',
  label: 'Houseplant',
  family: 'home',
  keywords: ['houseplants', 'houseplant', 'potted plant', 'potted plants', 'pot plant', 'indoor plant', 'indoor plants', 'water the houseplants', 'water your houseplants', 'monstera', 'pothos', 'repot', 'repotting'],
  outline: [
    ...leaf(90, 0.2, 0.37, 0.11),
    ...leaf(140, 0.16, 0.36, 0.1),
    ...leaf(40, 0.16, 0.36, 0.1),
    ...leaf(176, 0.13, 0.31, 0.08),
    ...leaf(4, 0.13, 0.31, 0.08),
    // The pot.
    { line: rounded(0.27, 0.27, 0.73, 0.35, 0.025), width: 0.036 },
    { line: [[0.31, 0.27], [0.36, 0.04], [0.64, 0.04], [0.69, 0.27]], width: 0.045 },
  ],
  motion: { kind: 'bob', part: 'leaves', seconds: 4, x: 0.012, y: 0.006 },
  depth: 0.14,
};
