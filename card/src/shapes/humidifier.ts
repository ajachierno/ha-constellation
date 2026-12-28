import { cloudOutline } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A puff of mist: a small cloud at `x` and `y`, whose size is a share of the big one's. */
const puff = (x: number, y: number, size: number, part: string): Piece[] =>
  cloudOutline().map((piece): Piece => {
    const more = { width: 0.026, weight: 1.2, part };
    if ('arc' in piece) {
      const [cx, cy, radius, from, to] = piece.arc;
      return { ...more, arc: [x + (cx - 0.5) * size, y + (cy - 0.6) * size, radius * size, from, to] };
    }
    return 'line' in piece ? { ...more, line: piece.line.map(([px, py]): XY => [x + (px - 0.5) * size, y + (py - 0.6) * size]) } : piece;
  });

export const humidifier: Shape = {
  id: 'humidifier',
  label: 'Humidifier',
  family: 'home',
  keywords: ['humidifier', 'diffuser', 'dehumidifier'],
  // The weather has it too.
  weak: ['humidity', 'mist'],
  outline: [
    // A round tank on a foot, with a spout at the top and water in it.
    { line: [[0.44, 0.5], [0.34, 0.46], [0.25, 0.36], [0.22, 0.24], [0.25, 0.12], [0.31, 0.05], [0.69, 0.05], [0.75, 0.12], [0.78, 0.24], [0.75, 0.36], [0.66, 0.46], [0.56, 0.5], [0.44, 0.5]], width: 0.045 },
    { line: [[0.27, 0.26], [0.35, 0.29], [0.43, 0.25], [0.51, 0.29], [0.59, 0.25], [0.67, 0.29], [0.73, 0.26]], width: 0.028 },
    ...puff(0.52, 0.6, 0.22, 'puff1'),
    ...puff(0.36, 0.73, 0.28, 'puff2'),
    ...puff(0.66, 0.83, 0.36, 'puff3'),
  ],
  motion: { kind: 'fall', parts: ['puff3', 'puff2', 'puff1'], seconds: 3.2, distance: -0.12 },
};
