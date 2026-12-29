import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const nightLight: Shape = {
  id: 'night-light',
  label: 'Night light',
  family: 'home',
  keywords: ['night light', 'night lights', 'nightlight', 'nightlights', 'nursery light', 'night lamp', 'bedside light', 'bedside lights'],
  outline: [
    // The outlet on the wall, with its lower socket free.
    { line: rounded(0.25, 0.02, 0.75, 0.98, 0.06), width: 0.04 },
    { line: [[0.43, 0.27], [0.43, 0.18]], width: 0.034 },
    { line: [[0.57, 0.27], [0.57, 0.18]], width: 0.034 },
    { arc: [0.5, 0.115, 0.03, 0, 360], width: 0.026 },
    // The light plugged in above, with a moon on it.
    { line: rounded(0.33, 0.4, 0.67, 0.9, 0.12), width: 0.042 },
    { arc: [0.49, 0.65, 0.115, 55, 305], width: 0.034, weight: 1.4, part: 'moon' },
    { arc: [0.565, 0.65, 0.095, 98, 262], width: 0.03, weight: 1.4, part: 'moon' },
    // Its glow.
    ...mirrored([[0.17, 0.65], [0.03, 0.65]], { width: 0.036, part: 'glow' }),
    ...mirrored([[0.17, 0.79], [0.05, 0.86]], { width: 0.036, part: 'glow' }),
    ...mirrored([[0.17, 0.51], [0.05, 0.44]], { width: 0.036, part: 'glow' }),
  ],
  motion: { kind: 'signal', parts: ['moon', 'glow'], seconds: 3.4, low: 0.25 },
};
