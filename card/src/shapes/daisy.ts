import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HEAD: XY = [0.5, 0.5];
/** A long petal with a round end, pointing `degrees` round. */
const petal = (degrees: number): Piece => ({
  line: [
    around(HEAD, 0.15, degrees - 8),
    around(HEAD, 0.38, degrees - 11.5),
    around(HEAD, 0.44, degrees - 8),
    around(HEAD, 0.465, degrees),
    around(HEAD, 0.44, degrees + 8),
    around(HEAD, 0.38, degrees + 11.5),
    around(HEAD, 0.15, degrees + 8),
  ],
  width: 0.03,
});

export const daisy: Shape = {
  id: 'daisy',
  label: 'Daisy',
  family: 'home',
  keywords: ['daisy', 'daisies', 'wildflower', 'wildflowers', 'chamomile'],
  except: ['daisy chain', 'daisy chained', 'daisy chaining', 'pushing up daisies'],
  outline: [
    ...Array.from({ length: 12 }, (_, i) => petal(90 + i * 30)),
    { arc: [...HEAD, 0.12, 0, 360], width: 0.036 },
    { fill: disc(...HEAD, 0.08) },
  ],
  motion: [
    { kind: 'rock', seconds: 5, degrees: 12 },
    { kind: 'pulse', seconds: 3.4, amount: 0.04 },
  ],
};
