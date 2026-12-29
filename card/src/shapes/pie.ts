import type { Piece, Shape, XY } from './shape';

const steam = [0.33, 0.5, 0.67].map((x, i): Piece => ({
  line: Array.from({ length: 13 }, (_, k): XY => [x + 0.022 * Math.sin((k / 12) * Math.PI * 2), 0.77 + (k / 12) * 0.16]),
  width: 0.026,
  part: `steam${i + 1}`,
}));
const crimps = Array.from({ length: 8 }, (_, i): Piece => ({ arc: [0.115 + i * 0.11, 0.38, 0.055, 0, 180], ry: 0.06, width: 0.034 }));

export const pie: Shape = {
  id: 'pie',
  label: 'Pie',
  family: 'home',
  keywords: ['pie', 'pies', 'pumpkin pie', 'pecan pie', 'slice of pie', 'pie crust', 'pot pie', 'key lime pie'],
  except: ['easy as pie', 'piece of the pie', 'slice of the pie', 'cutie pie', 'humble pie', 'raspberry pie', 'pie in the sky'],
  outline: [
    // The dish.
    { line: [[0.05, 0.37], [0.95, 0.37]], width: 0.042 },
    { line: [[0.1, 0.37], [0.2, 0.1], [0.23, 0.08], [0.77, 0.08], [0.8, 0.1], [0.9, 0.37]], width: 0.045 },
    ...[0.3, 0.43, 0.57, 0.7].map((x): Piece => ({ line: [[0.5 + (x - 0.5) * 1.18, 0.31], [x, 0.14]], width: 0.024 })),
    ...crimps,
    { arc: [0.5, 0.42, 0.37, 4, 176], ry: 0.27, width: 0.045 },
    // Slits in the crust.
    { line: [[0.35, 0.51], [0.38, 0.59]], width: 0.03 },
    { line: [[0.5, 0.52], [0.5, 0.61]], width: 0.03 },
    { line: [[0.65, 0.51], [0.62, 0.59]], width: 0.03 },
    ...steam,
  ],
  motion: { kind: 'fall', parts: ['steam2', 'steam1', 'steam3'], seconds: 2.8, distance: -0.05 },
};
