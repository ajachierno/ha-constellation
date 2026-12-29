import type { Piece, Shape } from './shape';

const bars = ([[0.77, 0.026], [0.815, 0.014], [0.855, 0.03], [0.9, 0.016]] as const).map(([x, width]): Piece => ({
  line: [[x, 0.34], [x, 0.66]],
  width,
}));

export const boardingPass: Shape = {
  id: 'boarding-pass',
  label: 'Boarding pass',
  family: 'travel',
  keywords: ['boarding pass', 'boarding passes', 'boarding group', 'boarding time', 'now boarding', 'plane ticket', 'plane tickets', 'airline ticket', 'airfare', 'seat number', 'window seat', 'aisle seat'],
  outline: [
    // Notched where the stub tears off.
    { line: [[0.62, 0.2], [0.03, 0.2], [0.03, 0.8], [0.62, 0.8]], width: 0.045 },
    { line: [[0.74, 0.8], [0.97, 0.8], [0.97, 0.2], [0.74, 0.2]], width: 0.045 },
    { arc: [0.68, 0.8, 0.06, 180, 360], width: 0.04 },
    { arc: [0.68, 0.2, 0.06, 180, 0], width: 0.04 },
    ...[0.62, 0.5, 0.38].map((y): Piece => ({ line: [[0.68, y + 0.03], [0.68, y - 0.03]], width: 0.024 })),
    ...bars,
    // A plane, seen from above.
    { line: [[0.13, 0.55], [0.54, 0.55]], width: 0.055, weight: 1.3, part: 'plane' },
    { line: [[0.27, 0.71], [0.39, 0.55], [0.27, 0.39]], width: 0.045, weight: 1.3, part: 'plane' },
    { line: [[0.12, 0.62], [0.18, 0.55], [0.12, 0.48]], width: 0.036, weight: 1.3, part: 'plane' },
    { line: [[0.13, 0.3], [0.52, 0.3]], width: 0.03 },
  ],
  motion: { kind: 'bob', part: 'plane', seconds: 2.8, x: 0.03 },
};
