import type { Shape } from './shape';

export const fireHelmet: Shape = {
  id: 'fire-helmet',
  label: 'Fire helmet',
  family: 'warning',
  keywords: ['fire helmet', 'fire helmets', 'firefighter helmet', 'fireman', 'firemen', 'fire chief', 'fire crew', 'fire crews'],
  outline: [
    { arc: [0.5, 0.42, 0.31, 0, 180], ry: 0.48, width: 0.046 },
    // The wide brim, and where the shell meets it.
    { line: [[0.19, 0.42], [0.04, 0.3], [0.06, 0.21], [0.25, 0.14], [0.5, 0.11], [0.75, 0.14], [0.94, 0.21], [0.96, 0.3], [0.81, 0.42]], width: 0.046 },
    { arc: [0.5, 0.42, 0.31, 180, 360], ry: 0.16, width: 0.036 },
    // The badge on the front, with a flame.
    { line: [[0.5, 0.8], [0.44, 0.74], [0.34, 0.73], [0.35, 0.5], [0.41, 0.4], [0.5, 0.34], [0.59, 0.4], [0.65, 0.5], [0.66, 0.73], [0.56, 0.74], [0.5, 0.8]], width: 0.034 },
    { fill: [[0.51, 0.69], [0.57, 0.6], [0.585, 0.52], [0.55, 0.45], [0.5, 0.425], [0.45, 0.45], [0.415, 0.52], [0.44, 0.59], [0.47, 0.56]], weight: 1.1, part: 'flame' },
  ],
  motion: [
    { kind: 'pulse', part: 'flame', centre: [0.5, 0.45], seconds: 0.9, amount: 0.16 },
    { kind: 'rock', seconds: 3.4, degrees: 7 },
  ],
};
