import type { Piece, Shape } from './shape';

const bands = [0.46, 0.37, 0.28].map((radius, i): Piece => ({
  arc: [0.5, 0.39, radius, 180, 0],
  width: 0.045,
  part: `band${i + 1}`,
}));
/** A small cloud at one foot. */
const puff = (x: number): Piece[] => [
  { arc: [x - 0.1, 0.2, 0.075, 100, 270], width: 0.038 },
  { arc: [x, 0.24, 0.09, 165, 15], width: 0.038 },
  { arc: [x + 0.1, 0.2, 0.075, 80, -90], width: 0.038 },
  { line: [[x - 0.1, 0.125], [x + 0.1, 0.125]], width: 0.038 },
];

export const rainbow: Shape = {
  id: 'rainbow',
  label: 'Rainbow',
  family: 'weather',
  keywords: ['rainbow', 'rainbows', 'rainbow mode', 'color loop'],
  outline: [...bands, ...puff(0.18), ...puff(0.82)],
  motion: { kind: 'signal', parts: ['band3', 'band2', 'band1'], seconds: 3, low: 0.35 },
};
