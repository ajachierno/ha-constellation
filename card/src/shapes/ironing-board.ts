import type { Shape } from './shape';

export const ironingBoard: Shape = {
  id: 'ironing-board',
  label: 'Ironing board',
  family: 'home',
  keywords: ['ironing board', 'ironing boards', 'ironing board cover', 'do the ironing', 'pile of ironing'],
  outline: [
    // The board, its nose to the left.
    { line: [[0.03, 0.62], [0.07, 0.67], [0.16, 0.7], [0.95, 0.7], [0.97, 0.56], [0.16, 0.55], [0.07, 0.58], [0.03, 0.62]], width: 0.042 },
    // The legs cross.
    { line: [[0.28, 0.55], [0.76, 0.07]], width: 0.038 },
    { line: [[0.76, 0.55], [0.28, 0.07]], width: 0.038 },
    { line: [[0.18, 0.06], [0.36, 0.06]], width: 0.04 },
    { line: [[0.68, 0.06], [0.86, 0.06]], width: 0.04 },
    // The iron on it.
    { line: [[0.52, 0.72], [0.84, 0.72], [0.83, 0.83], [0.66, 0.83], [0.57, 0.79], [0.52, 0.72]], width: 0.034, part: 'iron' },
    { line: [[0.82, 0.83], [0.83, 0.92], [0.79, 0.95], [0.65, 0.95], [0.63, 0.91], [0.68, 0.84]], width: 0.032, part: 'iron' },
  ],
  motion: { kind: 'shift', part: 'iron', seconds: 3.4, x: -0.3 },
};
