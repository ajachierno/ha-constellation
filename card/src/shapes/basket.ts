import { rounded } from './draw';
import type { Shape } from './shape';

export const basket: Shape = {
  id: 'basket',
  label: 'Basket',
  family: 'home',
  keywords: ['basket', 'baskets', 'laundry basket', 'hamper', 'picnic', 'picnics', 'groceries', 'grocery', 'farmers market'],
  outline: [
    { arc: [0.5, 0.55, 0.36, 0, 180], ry: 0.41, width: 0.045 },
    { line: rounded(0.03, 0.45, 0.97, 0.56, 0.04), width: 0.042 },
    { line: [[0.09, 0.45], [0.19, 0.04], [0.81, 0.04], [0.91, 0.45]], width: 0.045 },
    // The weave.
    { line: [[0.13, 0.31], [0.87, 0.31]], width: 0.024 },
    { line: [[0.16, 0.18], [0.84, 0.18]], width: 0.024 },
    { line: [[0.3, 0.45], [0.35, 0.04]], width: 0.024 },
    { line: [[0.5, 0.45], [0.5, 0.04]], width: 0.024 },
    { line: [[0.7, 0.45], [0.65, 0.04]], width: 0.024 },
 ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
