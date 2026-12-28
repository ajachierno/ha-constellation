import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const HEAD: XY = [0.64, 0.66];
const star = Array.from({ length: 11 }, (_, i) => around(HEAD, i % 2 ? 0.115 : 0.27, 45 + i * 36));
/** A glint with four points. */
const glint = (x: number, y: number, size: number, part: string): Piece => ({
  line: Array.from({ length: 9 }, (_, i) => around([x, y], i % 2 ? size * 0.3 : size, 90 + i * 45)),
  width: 0.024,
  weight: 1.4,
  part,
});

export const magicWand: Shape = {
  id: 'magic-wand',
  label: 'Magic wand',
  family: 'good news',
  keywords: ['magic wand', 'magic', 'magic trick', 'magic tricks', 'magical', 'magician', 'wizard', 'abracadabra', 'make a wish'],
  outline: [
    { line: star, width: 0.044, weight: 1.3 },
    // The stick.
    { line: [[0.51, 0.59], [0.04, 0.11], [0.11, 0.04], [0.58, 0.52]], width: 0.034 },
    glint(0.22, 0.7, 0.11, 'glint1'),
    glint(0.84, 0.23, 0.11, 'glint2'),
    glint(0.36, 0.91, 0.065, 'glint3'),
    glint(0.6, 0.18, 0.065, 'glint3'),
  ],
  motion: [
    { kind: 'signal', parts: ['glint1', 'glint2', 'glint3'], seconds: 1.8, low: 0.15 },
    { kind: 'rock', seconds: 2.4, degrees: 10 },
  ],
};
