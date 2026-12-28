import { mirrored } from './draw';
import type { Shape } from './shape';

export const pineTree: Shape = {
  id: 'pine-tree',
  label: 'Pine tree',
  family: 'home',
  keywords: ['pine tree', 'pine trees', 'evergreen', 'evergreens', 'forest', 'the woods'],
  outline: [
    // Three tiers, each wider than the one above.
    ...mirrored(
      [[0.5, 0.98], [0.3, 0.71], [0.4, 0.71], [0.2, 0.46], [0.34, 0.46], [0.1, 0.18], [0.5, 0.18]],
      { width: 0.046 },
    ),
    ...mirrored([[0.43, 0.18], [0.43, 0.03], [0.5, 0.03]], { width: 0.042 }),
 ],
  motion: { kind: 'sway', seconds: 6, degrees: 34 },
};
