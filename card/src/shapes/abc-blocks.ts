import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const block = (left: number, bottom: number, part: string): Piece => ({
  line: rounded(left, bottom, left + 0.43, bottom + 0.43, 0.05),
  width: 0.036,
  part,
});

export const abcBlocks: Shape = {
  id: 'abc-blocks',
  label: 'Letter blocks',
  family: 'data',
  keywords: ['alphabet', 'is spelled', 'spelled with', 'how to spell', 'spelling', 'spelling bee', 'toy blocks', 'building blocks', 'vocabulary'],
  weak: ['spell', 'spelled', 'letters'],
  outline: [
    block(0.285, 0.53, 'a'),
    { line: [[0.4, 0.63], [0.5, 0.87], [0.6, 0.63]], width: 0.042, weight: 1.3, part: 'a' },
    { line: [[0.44, 0.71], [0.56, 0.71]], width: 0.036, weight: 1.3, part: 'a' },
    block(0.04, 0.05, 'b'),
    { line: [[0.18, 0.15], [0.18, 0.39]], width: 0.042, weight: 1.3, part: 'b' },
    { line: [[0.18, 0.39], [0.27, 0.39]], width: 0.036, weight: 1.3, part: 'b' },
    { arc: [0.27, 0.332, 0.058, 90, -90], width: 0.036, weight: 1.3, part: 'b' },
    { line: [[0.18, 0.274], [0.28, 0.274]], width: 0.036, weight: 1.3, part: 'b' },
    { arc: [0.28, 0.212, 0.062, 90, -90], width: 0.036, weight: 1.3, part: 'b' },
    { line: [[0.28, 0.15], [0.18, 0.15]], width: 0.036, weight: 1.3, part: 'b' },
    block(0.53, 0.05, 'c'),
    { arc: [0.755, 0.27, 0.12, 45, 315], width: 0.042, weight: 1.3, part: 'c' },
  ],
  motion: { kind: 'signal', parts: ['a', 'b', 'c'], seconds: 2.7, low: 0.35 },
};
