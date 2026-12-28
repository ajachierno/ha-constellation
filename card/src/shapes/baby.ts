import { disc } from './draw';
import type { Shape } from './shape';

export const baby: Shape = {
  id: 'baby',
  label: 'Baby',
  family: 'home',
  keywords: ['baby', 'babies', 'baby monitor', 'newborn', 'toddler', 'diaper', 'diapers'],
  except: ['baby steps', 'baby carrots'],
  outline: [
    { arc: [0.5, 0.45, 0.37, 0, 360], width: 0.045 },
    // Ears.
    { arc: [0.13, 0.45, 0.09, 75, 285], width: 0.036 },
    { arc: [0.87, 0.45, 0.09, -105, 105], width: 0.036 },
    // One curl of hair.
    { line: [[0.53, 0.7], [0.46, 0.76], [0.44, 0.87]], width: 0.034 },
    { arc: [0.525, 0.87, 0.085, 180, -80], width: 0.034 },
    { fill: disc(0.34, 0.52, 0.045), weight: 2 },
    { fill: disc(0.66, 0.52, 0.045), weight: 2 },
    // The dummy: a shield and a ring.
    { arc: [0.5, 0.35, 0.14, 0, 360], ry: 0.075, width: 0.032 },
    { arc: [0.5, 0.21, 0.07, 0, 360], width: 0.026 },
 ],
  motion: { kind: 'rock', seconds: 3, degrees: 11 },
};
