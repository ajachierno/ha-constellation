import type { Piece, Shape, XY } from './shape';

const [LEFT, RIGHT, HIGH] = [0.115, 0.235, 0.115];
/** The letters of the sign, from the top down, each on its own base line. */
const letter = (i: number, strokes: readonly (readonly XY[])[]): Piece[] => {
  const base = 0.81 - i * 0.165;
  return strokes.map((line) => ({
    line: line.map(([x, y]): XY => [LEFT + x * (RIGHT - LEFT), base + y * HIGH]),
    width: 0.026,
    weight: 1.3,
    part: 'sign',
  }));
};

const windows = [0.66, 0.5, 0.34].flatMap((y) =>
  [0.5, 0.66, 0.82].map((x): Piece => ({ line: [[x, y - 0.035], [x, y + 0.035]], width: 0.06 })),
);

export const hotel: Shape = {
  id: 'hotel',
  label: 'Hotel',
  family: 'travel',
  keywords: ['hotel', 'hotels', 'motel', 'motels', 'hotel room', 'hotel reservation', 'room service', 'front desk', 'hostel', 'resort', 'bed and breakfast'],
  except: ['last resort'],
  outline: [
    { line: [[0.04, 0.09], [0.31, 0.09], [0.31, 0.97], [0.04, 0.97], [0.04, 0.09]], width: 0.036, part: 'sign' },
    ...letter(0, [[[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, 0.5], [1, 0.5]]]),
    ...letter(1, [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]]),
    ...letter(2, [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]]),
    ...letter(3, [[[1, 1], [0, 1], [0, 0], [1, 0]], [[0, 0.5], [0.8, 0.5]]]),
    ...letter(4, [[[0, 1], [0, 0], [1, 0]]]),
    // The building behind it.
    { line: [[0.31, 0.8], [0.95, 0.8], [0.95, 0.04], [0.31, 0.04], [0.31, 0.09]], width: 0.045 },
    ...windows,
    { line: [[0.58, 0.04], [0.58, 0.22], [0.74, 0.22], [0.74, 0.04]], width: 0.036 },
  ],
  motion: { kind: 'signal', parts: ['sign'], seconds: 2.8, low: 0.45 },
};
