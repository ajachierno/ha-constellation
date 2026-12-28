import { mirrored } from './draw';
import type { Shape } from './shape';

export const glasses: Shape = {
  id: 'glasses',
  label: 'Glasses',
  family: 'home',
  keywords: ['sunglasses', 'reading glasses', 'eyeglasses', 'your glasses', 'my glasses'],
  outline: [
    { arc: [0.27, 0.38, 0.19, 0, 360], width: 0.055 },
    { arc: [0.73, 0.38, 0.19, 0, 360], width: 0.055 },
    { arc: [0.5, 0.4, 0.07, 15, 165], width: 0.05 },
    // The arms, folded back behind.
    ...mirrored([[0.09, 0.43], [0.04, 0.5], [0.13, 0.74], [0.18, 0.78], [0.25, 0.76]], { width: 0.045 }),
    // Light on the lenses.
    ...[0.27, 0.73].map((x) => ({ arc: [x, 0.38, 0.11, 105, 160] as const, width: 0.025, weight: 1.4 })),
 ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 30 },
};
