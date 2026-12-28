import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Heat, rising inside. */
const heat = [0.34, 0.5, 0.66].map((x, i): Piece => ({
  line: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((step): XY => [x + 0.025 * Math.sin((step * Math.PI) / 4), 0.24 + step * 0.026]),
  width: 0.028,
  part: `heat${i + 1}`,
}));

export const oven: Shape = {
  id: 'oven',
  label: 'Oven',
  family: 'home',
  keywords: ['oven', 'ovens', 'preheat', 'preheated', 'preheating', 'bake', 'baking', 'roasting'],
  except: ['baking soda', 'baking powder', 'oven mitt', 'oven mitts'],
  outline: [
    { line: rounded(0.06, 0.05, 0.94, 0.95, 0.05), width: 0.045 },
    // The knobs, either side of the clock.
    { line: [[0.06, 0.76], [0.94, 0.76]], width: 0.035 },
    ...[0.17, 0.29, 0.71, 0.83].map((x): Piece => ({ fill: disc(x, 0.855, 0.036), weight: 1.4 })),
    { line: rounded(0.39, 0.81, 0.61, 0.9, 0.015), width: 0.022 },
    // The door, its handle and its window.
    { line: [[0.18, 0.66], [0.82, 0.66]], width: 0.055 },
    { line: rounded(0.18, 0.15, 0.82, 0.54, 0.05), width: 0.035 },
    ...heat,
  ],
  motion: { kind: 'fall', parts: ['heat1', 'heat3', 'heat2'], seconds: 2.8, distance: -0.05 },
};
