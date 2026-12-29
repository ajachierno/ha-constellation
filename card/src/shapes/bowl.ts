import type { Shape } from './shape';

export const bowl: Shape = {
  id: 'bowl',
  label: 'Bowl',
  family: 'home',
  keywords: ['bowl', 'bowls', 'mixing bowl', 'cereal', 'cereal bowl', 'oatmeal', 'porridge', 'bowl of soup', 'food bowl', 'water bowl', 'granola'],
  except: ['toilet bowl', 'rose bowl', 'bowl game', 'bowl games', 'dust bowl'],
  outline: [
    { arc: [0.5, 0.55, 0.46, 0, 360], ry: 0.11, width: 0.036 },
    { line: [[0.04, 0.55], [0.07, 0.4], [0.14, 0.27], [0.24, 0.17], [0.35, 0.12], [0.65, 0.12], [0.76, 0.17], [0.86, 0.27], [0.93, 0.4], [0.96, 0.55]], width: 0.046 },
    { line: [[0.35, 0.12], [0.36, 0.05], [0.64, 0.05], [0.65, 0.12]], width: 0.036 },
    // A stripe round it.
    { arc: [0.5, 0.42, 0.42, 188, 352], ry: 0.12, width: 0.022 },
    // A spoon leaning on the rim.
    { line: [[0.5, 0.52], [0.77, 0.87]], width: 0.036, part: 'spoon' },
    { line: [[0.77, 0.87], [0.8, 0.94], [0.86, 0.95], [0.87, 0.89], [0.82, 0.84], [0.77, 0.87]], width: 0.03, part: 'spoon' },
  ],
  motion: { kind: 'shift', part: 'spoon', seconds: 2.6, x: -0.09 },
};
