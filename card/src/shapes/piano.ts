import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const [LEFT, RIGHT, BOTTOM, TOP] = [0.03, 0.97, 0.18, 0.82];
const KEY = (RIGHT - LEFT) / 7;
const BLACK_END = 0.46;
/** Which white keys, from C to B, have a black one after them. */
const blacks = [1, 2, 4, 5, 6].map((key, i) => ({ x: LEFT + key * KEY, part: `black${i + 1}` }));

export const piano: Shape = {
  id: 'piano',
  label: 'Piano',
  family: 'media',
  keywords: ['piano', 'pianos', 'pianist', 'piano lesson', 'piano lessons', 'piano music', 'jazz'],
  outline: [
    { line: rounded(LEFT, BOTTOM, RIGHT, TOP, 0.035), width: 0.042 },
    // E and F have no black key between them, so that line runs all the way up.
    ...[1, 2, 3, 4, 5, 6].map((key): Piece => ({
      line: [[LEFT + key * KEY, BOTTOM], [LEFT + key * KEY, key === 3 ? TOP : BLACK_END]],
      width: 0.022,
    })),
    ...blacks.flatMap(({ x, part }): Piece[] => {
      const key: XY[] = [[x - 0.038, TOP], [x - 0.038, BLACK_END], [x + 0.038, BLACK_END], [x + 0.038, TOP]];
      return [
        { fill: key, weight: 0.6, part },
        { line: key, width: 0.02, part },
      ];
    }),
  ],
  // A run up the black keys.
  motion: { kind: 'signal', parts: blacks.map(({ part }) => part), seconds: 2.4, low: 0.4 },
};
