import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** One maraca. It leans `lean` degrees from upright, with the end of its handle at `foot`. */
const maraca = (foot: XY, lean: number, part: string): Piece[] => {
  /** `up` from the end of the handle, and `side` to the right. */
  const at = (up: number, side: number): XY => around(around(foot, up, 90 - lean), side, -lean);
  const egg = Array.from({ length: 25 }, (_, i): XY => {
    const [side, up] = around([0, 0], 1, -90 + i * 15);
    return at(0.63 + up * 0.215, side * (0.165 + up * 0.02));
  });
  return [
    { line: egg, width: 0.042, weight: 1.2, part },
    { line: [at(0, -0.03), at(0.42, -0.022), at(0.42, 0.022), at(0, 0.03), at(0, -0.03)], width: 0.03, part },
    // A painted band.
    { line: [at(0.57, -0.155), at(0.57, 0.155)], width: 0.024, part },
    { line: [-0.16, -0.08, 0, 0.08, 0.16].map((side, i) => at(i % 2 ? 0.71 : 0.63, side)), width: 0.024, part },
  ];
};

export const maracas: Shape = {
  id: 'maracas',
  label: 'Maracas',
  family: 'media',
  keywords: ['maracas', 'maraca', 'salsa music', 'latin music', 'mariachi', 'mariachi band', 'egg shaker'],
  outline: [...maraca([0.41, 0.12], -17, 'left'), ...maraca([0.59, 0.06], 17, 'right')],
  // They keep different time, so they take turns.
  motion: [
    { kind: 'bob', part: 'left', seconds: 0.8, y: 0.035 },
    { kind: 'bob', part: 'right', seconds: 1.1, y: 0.035 },
  ],
};
