import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

/** An open-wheeled racer from above: four fat wheels clear of a thin body, and a wing at each end. */
export const raceCar: Shape = {
  id: 'race-car',
  label: 'Race car',
  family: 'travel',
  keywords: ['racing car', 'racing cars', 'racecar', 'racecars', 'racing driver', 'racing drivers', 'race car driver', 'fastest lap'],
  outline: [
    { line: rounded(0.22, 0.87, 0.78, 0.96, 0.02), width: 0.036 },
    { line: rounded(0.24, 0.04, 0.76, 0.14, 0.02), width: 0.036 },
    ...mirrored([[0.455, 0.87], [0.42, 0.62], [0.33, 0.55], [0.32, 0.34], [0.42, 0.24], [0.43, 0.14]], { width: 0.042 }),
    ...mirrored(rounded(0.1, 0.62, 0.24, 0.82, 0.04), { width: 0.042, weight: 1.2 }),
    ...mirrored(rounded(0.06, 0.18, 0.24, 0.42, 0.04), { width: 0.042, weight: 1.2 }),
    ...mirrored([[0.24, 0.75], [0.43, 0.7]], { width: 0.024 }),
    ...mirrored([[0.24, 0.28], [0.38, 0.28]], { width: 0.024 }),
    // The driver's helmet, and the engine cover behind.
    { arc: [0.5, 0.52, 0.06, 0, 360], width: 0.034, weight: 1.3 },
    { line: [[0.5, 0.4], [0.5, 0.2]], width: 0.034 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.2, degrees: 5 },
    { kind: 'bob', seconds: 1.3, y: 0.012 },
  ],
};
