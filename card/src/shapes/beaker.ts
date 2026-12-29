import type { Piece, Shape } from './shape';

const mark = (y: number, long: number): Piece => ({ line: [[0.8, y], [0.8 - long, y]], width: 0.024 });
const bubble = (x: number, y: number, radius: number, i: number): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.022, weight: 1.4, part: `bubble${i}` });

export const beaker: Shape = {
  id: 'beaker',
  label: 'Beaker',
  family: 'data',
  keywords: ['beaker', 'beakers', 'glass beaker', 'lab glassware', 'science kit', 'science kits', 'chemistry set', 'chemistry sets', 'science project', 'science fair', 'science class'],
  outline: [
    // The glass, with its lip out to the left.
    {
      line: [[0.06, 0.84], [0.17, 0.76], [0.17, 0.12], [0.24, 0.05], [0.73, 0.05], [0.8, 0.12], [0.8, 0.8], [0.84, 0.84], [0.06, 0.84]],
      width: 0.046,
    },
    // The top of the liquid.
    { line: [[0.17, 0.5], [0.28, 0.53], [0.4, 0.5], [0.52, 0.47], [0.62, 0.5]], width: 0.034 },
    mark(0.68, 0.16),
    mark(0.59, 0.1),
    mark(0.5, 0.16),
    mark(0.41, 0.1),
    mark(0.32, 0.16),
    mark(0.23, 0.1),
    // The stirring rod.
    { line: [[0.4, 0.16], [0.7, 0.96]], width: 0.032, part: 'rod' },
    bubble(0.29, 0.2, 0.038, 1),
    bubble(0.27, 0.37, 0.028, 2),
    bubble(0.56, 0.27, 0.028, 3),
  ],
  motion: [
    { kind: 'bob', seconds: 2.6, x: 0.03, part: 'rod' },
    { kind: 'signal', parts: ['bubble1', 'bubble3', 'bubble2'], seconds: 2.6, low: 0.2 },
  ],
};
