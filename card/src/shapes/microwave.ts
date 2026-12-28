import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const steam = [0.29, 0.43].map((x, i): Piece => ({
  line: [0, 1, 2, 3, 4, 5, 6].map((step): XY => [x + 0.018 * Math.sin((step * Math.PI) / 3), 0.49 + step * 0.025]),
  width: 0.022,
  part: `steam${i + 1}`,
}));

export const microwave: Shape = {
  id: 'microwave',
  label: 'Microwave',
  family: 'home',
  keywords: ['microwave', 'microwaves', 'microwave oven', 'microwaved'],
  outline: [
    { line: rounded(0.03, 0.2, 0.97, 0.82, 0.06), width: 0.045 },
    { line: [[0.17, 0.2], [0.17, 0.14]], width: 0.05 },
    { line: [[0.83, 0.2], [0.83, 0.14]], width: 0.05 },
    // The window, with a bowl on the plate inside.
    { line: rounded(0.11, 0.28, 0.61, 0.74, 0.05), width: 0.032 },
    { line: [[0.2, 0.36], [0.52, 0.36]], width: 0.028 },
    { arc: [0.36, 0.46, 0.11, 180, 360], ry: 0.09, width: 0.03 },
    { line: [[0.23, 0.46], [0.49, 0.46]], width: 0.028 },
    ...steam,
    // The clock and the buttons.
    { line: [[0.69, 0.2], [0.69, 0.82]], width: 0.028 },
    { line: rounded(0.75, 0.64, 0.91, 0.74, 0.015), width: 0.022 },
    ...[0.54, 0.43, 0.32].flatMap((y): Piece[] => [0.78, 0.88].map((x) => ({ fill: disc(x, y, 0.028), weight: 1.4 }))),
  ],
  motion: { kind: 'fall', parts: ['steam1', 'steam2'], seconds: 2.4, distance: -0.05 },
};
