import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const [LEFT, RIGHT, FOLDS] = [0.3, 0.72, 6];
const fold = (RIGHT - LEFT) / FOLDS;
/** The edge of the bellows, in and out from `inner` to `outer`. */
const zigzag = (inner: number, outer: number): XY[] =>
  Array.from({ length: FOLDS * 2 + 1 }, (_, i): XY => [LEFT + (i * fold) / 2, i % 2 ? outer : inner]);

export const accordion: Shape = {
  id: 'accordion',
  label: 'Accordion',
  family: 'media',
  keywords: ['accordion', 'accordions', 'accordionist', 'squeezebox', 'concertina', 'polka', 'polka music'],
  except: ['accordion door', 'accordion doors', 'accordion fold'],
  outline: [
    { line: rounded(0.04, 0.12, LEFT, 0.88, 0.05), width: 0.042 },
    { line: rounded(RIGHT, 0.12, 0.96, 0.88, 0.05), width: 0.042 },
    // The bellows.
    { line: zigzag(0.76, 0.84), width: 0.034 },
    { line: zigzag(0.24, 0.16), width: 0.034 },
    ...Array.from({ length: FOLDS - 1 }, (_, i): Piece => {
      const x = LEFT + (i + 1) * fold;
      return { line: [[x, 0.24], [x, 0.76]], width: 0.024 };
    }),
    // The piano keys down one end.
    { line: [[0.18, 0.12], [0.18, 0.88]], width: 0.024 },
    ...[0.24, 0.36, 0.48, 0.6, 0.72].map((y): Piece => ({ line: [[0.05, y + 0.02], [0.17, y + 0.02]], width: 0.026 })),
    // The buttons down the other.
    ...[0.26, 0.42, 0.58, 0.74].map((y): Piece => ({ fill: disc(0.84, y, 0.032), weight: 1.2 })),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 7 },
};
