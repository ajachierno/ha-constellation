import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const jamJar: Shape = {
  id: 'jam-jar',
  label: 'Jam jar',
  family: 'home',
  keywords: ['jar of jam', 'jam jar', 'jam jars', 'strawberry jam', 'raspberry jam', 'blackberry jam', 'marmalade', 'homemade jam', 'jams and jellies'],
  outline: [
    // The glass.
    ...mirrored([[0.7, 0.62], [0.8, 0.55], [0.82, 0.47], [0.82, 0.12], [0.79, 0.06], [0.73, 0.04], [0.5, 0.04]], { width: 0.045 }),
    // A cloth over the lid, tied round and hanging in points.
    ...mirrored([[0.5, 0.96], [0.68, 0.95], [0.76, 0.9], [0.76, 0.75]], { width: 0.042 }),
    { line: [[0.24, 0.75], [0.76, 0.75]], width: 0.036 },
    { line: [[0.24, 0.75], [0.13, 0.64], [0.25, 0.66], [0.32, 0.6], [0.41, 0.66], [0.5, 0.6], [0.59, 0.66], [0.68, 0.6], [0.75, 0.66], [0.87, 0.64], [0.76, 0.75]], width: 0.034 },
    ...mirrored([[0.59, 0.95], [0.6, 0.76]], { width: 0.018 }),
    { line: [[0.25, 0.86], [0.75, 0.86]], width: 0.018 },
    // The label, with a berry on it.
    { line: rounded(0.3, 0.14, 0.7, 0.49, 0.04), width: 0.03 },
    { line: [[0.5, 0.37], [0.56, 0.39], [0.61, 0.36], [0.6, 0.29], [0.5, 0.19], [0.4, 0.29], [0.39, 0.36], [0.44, 0.39], [0.5, 0.37]], width: 0.028 },
    { line: [[0.43, 0.44], [0.5, 0.38], [0.57, 0.44]], width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
