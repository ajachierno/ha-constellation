import type { Shape } from './shape';

export const shoppingBag: Shape = {
  id: 'shopping-bag',
  label: 'Shopping bag',
  family: 'money',
  keywords: ['shopping bag', 'shopping bags', 'shopping', 'shopping trip', 'the mall', 'purchase', 'purchases', 'purchased'],
  weak: ['bag', 'bags', 'bought'],
  outline: [
    { line: [[0.1, 0.03], [0.17, 0.7], [0.83, 0.7], [0.9, 0.03], [0.1, 0.03]], width: 0.048 },
    // The handle, from two holes in the front.
    { line: [[0.33, 0.56], [0.33, 0.8]], width: 0.036 },
    { arc: [0.5, 0.8, 0.17, 180, 0], width: 0.036 },
    { line: [[0.67, 0.8], [0.67, 0.56]], width: 0.036 },
    { arc: [0.33, 0.54, 0.025, 0, 360], width: 0.025 },
    { arc: [0.67, 0.54, 0.025, 0, 360], width: 0.025 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 9 },
};
