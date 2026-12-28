import { disc } from './draw';
import type { Piece, Shape } from './shape';

const chips = ([[0.3, 0.62, 0.05], [0.5, 0.52, 0.045], [0.27, 0.36, 0.042], [0.48, 0.25, 0.05], [0.69, 0.38, 0.045], [0.44, 0.76, 0.035]] as const).map(
  ([x, y, radius]): Piece => ({ fill: disc(x, y, radius), weight: 1.3 }),
);
const crumbs = ([[0.82, 0.78, 0.03], [0.93, 0.83, 0.026], [0.79, 0.92, 0.024]] as const).map(
  ([x, y, radius], i): Piece => ({ fill: disc(x, y, radius), weight: 1.6, part: `crumb${i + 1}` }),
);

export const cookie: Shape = {
  id: 'cookie',
  label: 'Cookie',
  family: 'home',
  keywords: ['cookie', 'cookies', 'biscuit', 'biscuits', 'chocolate chip'],
  weak: ['snack', 'snacks'],
  except: ['browser cookies', 'accept cookies', 'cookie settings', 'cookie policy', 'clear cookies', 'tracking cookies'],
  outline: [
    // Round but for a bite of three teeth.
    { arc: [0.47, 0.47, 0.42, 74, 376], width: 0.045 },
    { arc: [0.623, 0.807, 0.077, 119, 299], width: 0.04 },
    { arc: [0.7, 0.7, 0.057, 135, 315], width: 0.04 },
    { arc: [0.807, 0.623, 0.077, 151, 331], width: 0.04 },
    ...chips,
    ...crumbs,
  ],
  motion: { kind: 'fall', parts: ['crumb1', 'crumb3', 'crumb2'], seconds: 2.8, distance: 0.12 },
};
