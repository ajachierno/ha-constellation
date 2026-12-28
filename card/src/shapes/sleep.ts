import type { Piece, Shape } from './shape';

/** A letter Z with its lower left corner at a place. */
const letter = (x: number, y: number, size: number, width: number, part: string): Piece => ({
  line: [[x, y + size], [x + size * 0.92, y + size], [x, y], [x + size * 0.92, y]],
  width,
  part,
});

export const sleep: Shape = {
  id: 'sleep',
  label: 'Sleep',
  family: 'time',
  keywords: ['asleep', 'sleeping', 'fell asleep', 'sleep well', 'sleep tight', 'sweet dreams', 'nap', 'naps', 'nap time', 'sleepy', 'snoring'],
  outline: [
    letter(0.06, 0.05, 0.4, 0.062, 'z1'),
    letter(0.51, 0.42, 0.26, 0.05, 'z2'),
    letter(0.78, 0.79, 0.17, 0.038, 'z3'),
  ],
  motion: [
    { kind: 'signal', parts: ['z1', 'z2', 'z3'], seconds: 2.7, low: 0.2 },
    { kind: 'bob', seconds: 3.6, y: 0.02 },
  ],
};
