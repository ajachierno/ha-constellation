import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const shorts: Shape = {
  id: 'shorts',
  label: 'Shorts',
  family: 'home',
  keywords: ['wear shorts', 'wearing shorts', 'pair of shorts', 'shorts weather', 'gym shorts', 'running shorts', 'cargo shorts', 'denim shorts', 'shorts and a'],
  weak: ['shorts'],
  outline: [
    { line: rounded(0.17, 0.76, 0.83, 0.88, 0.03), width: 0.038 },
    ...mirrored([[0.18, 0.76], [0.12, 0.5], [0.04, 0.18], [0.45, 0.12], [0.5, 0.42]], { width: 0.045 }),
    ...mirrored([[0.065, 0.26], [0.46, 0.2]], { width: 0.024 }),
    { line: [[0.5, 0.76], [0.5, 0.42]], width: 0.026 },
    ...mirrored([[0.3, 0.75], [0.27, 0.62], [0.16, 0.57]], { width: 0.024 }),
    // The drawstring.
    ...mirrored([[0.49, 0.8], [0.45, 0.71], [0.43, 0.6]], { width: 0.022, weight: 1.4 }),
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 30 },
};
