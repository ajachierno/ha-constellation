import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** A slice of bread standing in the slot. */
const slice = (x: number): Piece => ({
  line: [[x - 0.12, 0.59], [x - 0.12, 0.76], [x - 0.16, 0.81], [x - 0.15, 0.89], [x - 0.08, 0.93], [x + 0.08, 0.93], [x + 0.15, 0.89], [x + 0.16, 0.81], [x + 0.12, 0.76], [x + 0.12, 0.59]],
  width: 0.04,
  part: 'toast',
});

export const toaster: Shape = {
  id: 'toaster',
  label: 'Toaster',
  family: 'home',
  keywords: ['toaster', 'the toaster', 'a toaster', 'your toaster', 'toasters', 'toaster oven', 'slice of toast', 'slices of toast', 'piece of toast'],
  outline: [
    { line: rounded(0.06, 0.13, 0.9, 0.57, 0.1), width: 0.045 },
    slice(0.3),
    slice(0.66),
    { line: [[0.18, 0.13], [0.18, 0.06], [0.28, 0.06], [0.28, 0.13]], width: 0.036 },
    { line: [[0.68, 0.13], [0.68, 0.06], [0.78, 0.06], [0.78, 0.13]], width: 0.036 },
    // The lever and the dial.
    { line: [[0.76, 0.48], [0.76, 0.33]], width: 0.028 },
    { line: rounded(0.69, 0.23, 0.83, 0.33, 0.03), width: 0.032 },
    { arc: [0.26, 0.33, 0.07, 0, 360], width: 0.032 },
    { line: [[0.26, 0.33], [0.3, 0.37]], width: 0.026 },
  ],
  motion: { kind: 'bob', seconds: 2, y: 0.03, part: 'toast' },
};
