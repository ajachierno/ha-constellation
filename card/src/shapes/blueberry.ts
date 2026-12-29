import { around } from './draw';
import type { Piece, Shape } from './shape';

/** A berry with the little star of its crown, which faces up and to one side. */
function berry(x: number, y: number, radius: number, lean: number): Piece[] {
  const star = Array.from({ length: 11 }, (_, i) => around([x + lean, y + radius * 0.25], radius * (i % 2 ? 0.2 : 0.48), 90 + i * 36));
  return [
    { arc: [x, y, radius, 0, 360], width: 0.042 },
    { line: star, width: 0.026 },
    { arc: [x, y, radius * 0.7, 200, 260], width: 0.022 },
  ];
}

export const blueberry: Shape = {
  id: 'blueberry',
  label: 'Blueberries',
  family: 'home',
  keywords: ['blueberries', 'blueberry', 'blueberry pie', 'blueberry muffin', 'blueberry muffins', 'blueberry pancakes', 'fresh blueberries', 'frozen blueberries'],
  outline: [
    ...berry(0.27, 0.27, 0.23, -0.02),
    ...berry(0.74, 0.27, 0.22, 0.02),
    ...berry(0.49, 0.67, 0.23, 0),
    { line: [[0.7, 0.75], [0.74, 0.87], [0.84, 0.94], [0.96, 0.95], [0.94, 0.83], [0.85, 0.75], [0.7, 0.75]], width: 0.032 },
    { line: [[0.7, 0.75], [0.86, 0.87]], width: 0.02 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
