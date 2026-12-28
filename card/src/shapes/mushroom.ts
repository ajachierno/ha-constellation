import { mirrored } from './draw';
import type { Shape } from './shape';

export const mushroom: Shape = {
  id: 'mushroom',
  label: 'Mushroom',
  family: 'home',
  keywords: ['mushroom', 'mushrooms', 'toadstool', 'fungus', 'portobello', 'shiitake'],
  outline: [
    { arc: [0.5, 0.5, 0.46, 0, 180], ry: 0.45, width: 0.048 },
    { arc: [0.5, 0.5, 0.46, 180, 360], ry: 0.09, width: 0.044 },
    // Its spots.
    { arc: [0.48, 0.76, 0.085, 0, 360], width: 0.032 },
    { arc: [0.24, 0.6, 0.06, 0, 360], width: 0.03 },
    { arc: [0.73, 0.61, 0.07, 0, 360], width: 0.03 },
    ...mirrored([[0.39, 0.4], [0.39, 0.25], [0.34, 0.13], [0.36, 0.06], [0.42, 0.04], [0.5, 0.04]], { width: 0.044 }),
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 7 },
};
