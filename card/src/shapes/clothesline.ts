import type { Piece, Shape } from './shape';

const peg = (x: number, y: number): Piece => ({ line: [[x, y + 0.045], [x, y - 0.035]], width: 0.026, weight: 1.4 });

export const clothesline: Shape = {
  id: 'clothesline',
  label: 'Clothesline',
  family: 'home',
  keywords: ['clothesline', 'clotheslines', 'clothes line', 'washing line', 'clothespin', 'clothespins', 'clothes pegs', 'hang the laundry', 'hang the washing', 'line dry'],
  outline: [
    // The posts and the line.
    { line: [[0.05, 0.06], [0.05, 0.92]], width: 0.042 },
    { line: [[0.95, 0.06], [0.95, 0.92]], width: 0.042 },
    { line: [[0.05, 0.86], [0.2, 0.82], [0.35, 0.795], [0.5, 0.785], [0.65, 0.795], [0.8, 0.82], [0.95, 0.86]], width: 0.022 },
    // A shirt.
    {
      line: [
        [0.23, 0.79], [0.3, 0.76], [0.37, 0.77], [0.44, 0.78], [0.55, 0.66], [0.48, 0.59], [0.44, 0.63],
        [0.44, 0.34], [0.23, 0.34], [0.23, 0.63], [0.19, 0.59], [0.12, 0.66], [0.23, 0.79],
      ],
      width: 0.034,
      part: 'wash',
    },
    // Trousers.
    { line: [[0.62, 0.78], [0.84, 0.8], [0.87, 0.2], [0.76, 0.2], [0.735, 0.58], [0.71, 0.2], [0.6, 0.2], [0.62, 0.78]], width: 0.034, part: 'wash' },
    { line: [[0.62, 0.71], [0.845, 0.72]], width: 0.022, part: 'wash' },
    peg(0.24, 0.81),
    peg(0.43, 0.79),
    peg(0.64, 0.795),
    peg(0.82, 0.825),
  ],
  // The wind gets under the washing.
  motion: { kind: 'flap', part: 'wash', hinge: 0.79, seconds: 3, degrees: 28 },
};
