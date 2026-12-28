import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const scissors: Shape = {
  id: 'scissors',
  label: 'Scissors',
  family: 'tools',
  keywords: ['scissors', 'haircut', 'haircuts', 'hair appointment', 'barber', 'coupon', 'coupons'],
  weak: ['trim', 'snip'],
  outline: [
    // Each blade runs from its tip, past the screw, to the ring on the other side.
    ...mirrored([[0.345, 0.31], [0.54, 0.54], [0.8, 0.97], [0.76, 0.72], [0.62, 0.48], [0.405, 0.25]], { width: 0.038 }),
    { arc: [0.27, 0.18, 0.15, 0, 360], width: 0.05 },
    { arc: [0.73, 0.18, 0.15, 0, 360], width: 0.05 },
    { fill: disc(0.5, 0.43, 0.03), weight: 2 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 12 },
};
