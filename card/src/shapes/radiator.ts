import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const columns = [0.22, 0.37, 0.52, 0.67, 0.82];
const wisps = [0.32, 0.52, 0.72].map((x, i): Piece => ({
  line: Array.from({ length: 11 }, (_, k): XY => [x + 0.03 * Math.sin((k / 10) * Math.PI * 2), 0.76 + k * 0.021]),
  width: 0.03,
  part: `heat${i + 1}`,
}));

export const radiator: Shape = {
  id: 'radiator',
  label: 'Radiator',
  family: 'home',
  keywords: ['radiator', 'radiators', 'space heater', 'space heaters', 'baseboard heater', 'underfloor heating', 'central heating'],
  weak: ['heater', 'heating'],
  outline: [
    ...columns.map((x): Piece => ({ line: rounded(x - 0.055, 0.14, x + 0.055, 0.68, 0.054), width: 0.035 })),
    // What joins them, at the top and the bottom.
    ...columns.slice(1).flatMap((x): Piece[] => [0.25, 0.57].map((y) => ({ line: [[x - 0.095, y], [x - 0.055, y]], width: 0.035 }))),
    { line: [[0.22, 0.14], [0.22, 0.05]], width: 0.04 },
    { line: [[0.82, 0.14], [0.82, 0.05]], width: 0.04 },
    // The pipe and its tap.
    { line: [[0.165, 0.25], [0.07, 0.25], [0.07, 0.05]], width: 0.035 },
    { line: [[0.07, 0.25], [0.07, 0.36]], width: 0.06 },
    ...wisps,
  ],
  motion: { kind: 'fall', parts: ['heat1', 'heat3', 'heat2'], seconds: 3, distance: -0.08 },
};
