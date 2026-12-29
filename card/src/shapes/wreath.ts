import { around, disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.56];
/** A ring of leaf tips between two distances from the middle, open at the bottom for the bow. */
const leaves = (near: number, far: number, tips: number): XY[] =>
  Array.from({ length: tips * 2 + 1 }, (_, i) => around(MIDDLE, i % 2 ? far : near, -52 + (i * 142) / tips));

export const wreath: Shape = {
  id: 'wreath',
  label: 'Wreath',
  family: 'home',
  keywords: ['wreath', 'wreaths', 'christmas wreath', 'door wreath', 'boughs of holly', 'christmas garland', 'holly wreath'],
  outline: [
    { line: leaves(0.35, 0.43, 17), width: 0.034 },
    { line: leaves(0.25, 0.19, 12), width: 0.03 },
    ...[-20, 35, 90, 145, 200].map((degrees, i): Piece => {
      const [x, y] = around(MIDDLE, 0.3, degrees);
      return { fill: disc(x, y, 0.032), weight: 2.4, part: `berry${(i % 3) + 1}` };
    }),
    // The bow.
    ...mirrored([[0.5, 0.19], [0.39, 0.27], [0.31, 0.26], [0.29, 0.19], [0.31, 0.12], [0.39, 0.11], [0.5, 0.19]], { width: 0.036 }),
    ...mirrored([[0.5, 0.19], [0.46, 0.1], [0.39, 0.02]], { width: 0.036 }),
    { fill: disc(0.5, 0.19, 0.036), weight: 1.6 },
  ],
  motion: { kind: 'signal', parts: ['berry1', 'berry2', 'berry3'], seconds: 2.4, low: 0.25 },
};
