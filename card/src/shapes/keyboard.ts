import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const PARTS = ['key1', 'key2', 'key3', 'key4', 'key5'];
/** Three rows of keys, dealt out so that they light up here and there, as in typing. */
const keys = [0.67, 0.55, 0.43].flatMap((y, row) =>
  Array.from({ length: 7 }, (_, i): Piece => {
    const x = 0.155 + i * 0.115;
    return { line: [[x - 0.027, y], [x + 0.027, y]], width: 0.055, weight: 1.6, part: PARTS[(i * 3 + row * 2) % 5]! };
  }),
);

export const keyboard: Shape = {
  id: 'keyboard',
  label: 'Keyboard',
  family: 'data',
  keywords: ['keyboard', 'keyboards', 'keypad', 'typing', 'typed'],
  weak: ['type'],
  outline: [
    { line: rounded(0.04, 0.2, 0.96, 0.78, 0.07), width: 0.042 },
    ...keys,
    { line: [[0.3, 0.31], [0.7, 0.31]], width: 0.05, weight: 1.4 },
  ],
  motion: { kind: 'signal', parts: PARTS, seconds: 2, low: 0.35 },
};
