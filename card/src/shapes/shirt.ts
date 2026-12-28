import { mirrored } from './draw';
import type { Shape } from './shape';

export const shirt: Shape = {
  id: 'shirt',
  label: 'Shirt',
  family: 'home',
  keywords: ['shirt', 'shirts', 't-shirt', 't-shirts', 'clothes', 'clothing', 'outfit', 'what to wear', 'wardrobe'],
  weak: ['wear'],
  outline: [
    // From the collar out over the shoulder, round the sleeve and down the side.
    ...mirrored([[0.36, 0.92], [0.24, 0.87], [0.03, 0.66], [0.17, 0.51], [0.27, 0.6], [0.27, 0.06], [0.5, 0.06]], { width: 0.05 }),
    { arc: [0.5, 0.92, 0.14, 180, 360], ry: 0.13, width: 0.045 },
    { arc: [0.5, 0.92, 0.14, 180, 360], ry: 0.06, width: 0.02 },
    ...mirrored([[0.08, 0.72], [0.22, 0.57]], { width: 0.018 }),
    { line: [[0.28, 0.12], [0.72, 0.12]], width: 0.018 },
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 30 },
};
