import type { Piece, Shape } from './shape';

export const toiletPaper: Shape = {
  id: 'toilet-paper',
  label: 'Toilet paper',
  family: 'home',
  keywords: ['toilet paper', 'toilet roll', 'toilet rolls', 'toilet paper roll', 'roll of toilet paper', 'rolls of toilet paper', 'out of toilet paper', 'more toilet paper', 'buy toilet paper', 'low on toilet paper', 'bathroom tissue'],
  outline: [
    // The end of the roll and its core.
    { arc: [0.25, 0.68, 0.18, 0, 360], ry: 0.27, width: 0.042 },
    { arc: [0.25, 0.68, 0.06, 0, 360], ry: 0.09, width: 0.032 },
    { line: [[0.25, 0.95], [0.77, 0.95]], width: 0.042 },
    { arc: [0.77, 0.68, 0.18, 90, 0], ry: 0.27, width: 0.042 },
    // The loose end hangs down, with the holes it tears along.
    { line: [[0.43, 0.68], [0.43, 0.06], [0.52, 0.09], [0.6, 0.05], [0.69, 0.09], [0.78, 0.05], [0.87, 0.09], [0.95, 0.06], [0.95, 0.68]], width: 0.04, part: 'sheet' },
    ...[0.49, 0.59, 0.69, 0.79, 0.89].map((x): Piece => ({ line: [[x - 0.022, 0.36], [x + 0.022, 0.36]], width: 0.024, weight: 1.3, part: 'sheet' })),
  ],
  motion: { kind: 'flap', part: 'sheet', hinge: 0.68, seconds: 3.4, degrees: 22 },
  depth: 0.08,
};
