import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const specks = [0.36, 0.5, 0.64].map((x, i): Piece => ({
  line: [[x - 0.012, i === 1 ? 0.06 : 0.11], [x + 0.012, i === 1 ? 0.045 : 0.095]],
  width: 0.032,
  weight: 1.5,
  part: `speck${i + 1}`,
}));

export const pepperMill: Shape = {
  id: 'pepper-mill',
  label: 'Pepper mill',
  family: 'home',
  keywords: ['pepper mill', 'pepper grinder', 'black pepper', 'ground pepper', 'peppercorn', 'peppercorns', 'fresh pepper', 'white pepper', 'pepper shaker'],
  weak: ['pepper'],
  except: ['pepper spray', 'cayenne pepper'],
  outline: [
    { arc: [0.5, 0.92, 0.045, 0, 360], width: 0.034 },
    // The head, which turns, then the waist and the foot.
    ...mirrored([[0.5, 0.865], [0.4, 0.85], [0.34, 0.79], [0.33, 0.73], [0.36, 0.67], [0.41, 0.63]], { width: 0.045 }),
    { line: [[0.38, 0.63], [0.62, 0.63]], width: 0.036 },
    ...mirrored([[0.39, 0.63], [0.36, 0.58], [0.39, 0.53], [0.41, 0.46], [0.39, 0.37], [0.32, 0.28], [0.29, 0.19]], { width: 0.045 }),
    { line: [[0.39, 0.53], [0.61, 0.53]], width: 0.022 },
    { line: [[0.32, 0.28], [0.68, 0.28]], width: 0.022 },
    { line: [[0.27, 0.19], [0.73, 0.19]], width: 0.045 },
    ...specks,
  ],
  motion: { kind: 'fall', parts: ['speck2', 'speck1', 'speck3'], seconds: 2, distance: 0.04 },
};
