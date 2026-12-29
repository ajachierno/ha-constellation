import { around, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const swirls = [0, 72, 144, 216, 288].map((from): Piece => ({
  line: Array.from({ length: 9 }, (_, i) => around(MIDDLE, 0.03 + (i / 8) * 0.2, from + i * 11)),
  width: 0.03,
}));

export const candy: Shape = {
  id: 'candy',
  label: 'Candy',
  family: 'good news',
  keywords: ['candy', 'candies', 'halloween candy', 'candy store', 'candy jar', 'sweet tooth', 'caramel', 'caramels', 'toffee'],
  except: ['candy crush', 'eye candy', 'arm candy'],
  outline: [
    { arc: [...MIDDLE, 0.24, 0, 360], width: 0.045 },
    ...swirls,
    // The twisted ends of the wrapper.
    ...mirrored([[0.73, 0.56], [0.92, 0.78], [0.9, 0.62], [0.98, 0.5], [0.9, 0.38], [0.92, 0.22], [0.73, 0.44]], { width: 0.042 }),
    ...mirrored([[0.77, 0.5], [0.88, 0.5]], { width: 0.024 }),
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 16 },
};
