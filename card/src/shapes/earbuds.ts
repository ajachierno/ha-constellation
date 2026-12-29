import { around, mirrored } from './draw';
import type { Shape, XY } from './shape';

const HEAD: XY = [0.23, 0.73];
/** Round the head from where the stem leaves it on the outside to where it comes back on the inside. */
const bud: XY[] = [
  ...Array.from({ length: 24 }, (_, i) => around(HEAD, 0.18, 215 - i * 11.7)),
  [0.25, 0.5],
  [0.25, 0.13],
  [0.21, 0.08],
  [0.13, 0.08],
  [0.085, 0.13],
  around(HEAD, 0.18, 215),
];

export const earbuds: Shape = {
  id: 'earbuds',
  label: 'Earbuds',
  family: 'media',
  keywords: ['earbuds', 'earbud', 'ear buds', 'wireless earbuds', 'ear bud', 'earphone', 'earbud case'],
  outline: [
    ...mirrored(bud, { width: 0.042 }),
    // The soft tips, which point at each other.
    ...mirrored([[0.38, 0.84], [0.44, 0.83], [0.46, 0.75], [0.44, 0.67], [0.38, 0.65]], { width: 0.036 }),
    ...mirrored([[0.17, 0.79], [0.25, 0.79]], { width: 0.034 }),
    ...mirrored([[0.13, 0.19], [0.21, 0.19]], { width: 0.026 }),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 7 },
};
