import { mirrored } from './draw';
import type { Shape } from './shape';

export const popsicle: Shape = {
  id: 'popsicle',
  label: 'Popsicle',
  family: 'good news',
  keywords: ['popsicles', 'popsicle', 'ice pop', 'ice pops', 'ice lolly', 'ice lollies', 'freezer pop', 'freezer pops', 'popsicle stick', 'popsicle sticks', 'frozen treat', 'frozen treats'],
  outline: [
    { arc: [0.5, 0.71, 0.25, 0, 180], width: 0.045 },
    ...mirrored([[0.75, 0.71], [0.75, 0.33], [0.71, 0.29], [0.5, 0.29]], { width: 0.045 }),
    ...mirrored([[0.6, 0.76], [0.6, 0.42]], { width: 0.034 }),
    // The stick.
    ...mirrored([[0.56, 0.29], [0.56, 0.08], [0.54, 0.04], [0.5, 0.03]], { width: 0.038 }),
    { line: [[0.31, 0.22], [0.31, 0.16]], width: 0.04, part: 'drip' },
  ],
  motion: { kind: 'fall', parts: ['drip'], seconds: 2.2, distance: 0.09 },
};
