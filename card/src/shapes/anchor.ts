import { mirrored } from './draw';
import type { Shape } from './shape';

export const anchor: Shape = {
  id: 'anchor',
  label: 'Anchor',
  family: 'travel',
  keywords: ['anchor', 'anchors', 'harbor', 'marina', 'nautical'],
  except: ['news anchor', 'anchor text', 'wall anchor', 'wall anchors'],
  outline: [
    { arc: [0.5, 0.87, 0.085, 0, 360], width: 0.045, weight: 1.2 },
    { line: [[0.5, 0.785], [0.5, 0.06]], width: 0.055, weight: 1.2 },
    { line: [[0.29, 0.67], [0.71, 0.67]], width: 0.055, weight: 1.2 },
    { arc: [0.5, 0.42, 0.37, 195, 345], width: 0.055, weight: 1.2 },
    ...mirrored([[0.04, 0.27], [0.11, 0.46], [0.27, 0.33], [0.04, 0.27]], { width: 0.03 }),
    ...mirrored([[0.41, 0.12], [0.5, 0.04]], { width: 0.04 }),
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 12 },
};
