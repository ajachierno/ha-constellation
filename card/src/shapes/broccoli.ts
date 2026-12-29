import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const CROWN: XY = [0.5, 0.57];
const florets = [-5, 33, 71, 109, 147, 185].map(
  (turn): Piece => ({ arc: [...around(CROWN, 0.28, turn), 0.125, turn - 78, turn + 78], width: 0.042 }),
);

export const broccoli: Shape = {
  id: 'broccoli',
  label: 'Broccoli',
  family: 'home',
  keywords: ['broccoli', 'broccoli florets', 'steamed broccoli', 'cauliflower'],
  outline: [
    ...florets,
    { arc: [0.37, 0.67, 0.09, 20, 200], width: 0.03 },
    { arc: [0.58, 0.73, 0.09, -10, 170], width: 0.03 },
    { arc: [0.68, 0.56, 0.08, 0, 180], width: 0.03 },
    { arc: [0.47, 0.54, 0.08, 10, 190], width: 0.03 },
    // The underside of the crown.
    { arc: [0.24, 0.45, 0.11, 170, 350], ry: 0.07, width: 0.04 },
    { arc: [0.76, 0.45, 0.11, 190, 370], ry: 0.07, width: 0.04 },
    // The stalk and its two branches.
    { line: [[0.35, 0.44], [0.39, 0.3], [0.4, 0.09], [0.43, 0.05], [0.57, 0.05], [0.6, 0.09], [0.61, 0.3], [0.65, 0.44]], width: 0.045 },
    { line: [[0.5, 0.28], [0.43, 0.43]], width: 0.028 },
    { line: [[0.5, 0.28], [0.57, 0.43]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
