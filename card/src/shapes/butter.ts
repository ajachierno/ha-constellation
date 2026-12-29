import type { Shape } from './shape';

export const butter: Shape = {
  id: 'butter',
  label: 'Butter',
  family: 'home',
  keywords: ['butter', 'stick of butter', 'sticks of butter', 'melted butter', 'butter dish', 'margarine'],
  except: ['peanut butter', 'almond butter', 'body butter', 'cocoa butter', 'butter knife', 'butter chicken', 'butter you up'],
  outline: [
    // The block.
    { line: [[0.4, 0.34], [0.8, 0.34], [0.8, 0.62], [0.4, 0.62], [0.4, 0.34]], width: 0.042 },
    { line: [[0.4, 0.62], [0.52, 0.75], [0.92, 0.75], [0.8, 0.62]], width: 0.038 },
    { line: [[0.92, 0.75], [0.92, 0.47], [0.8, 0.34]], width: 0.038 },
    // A slice cut from the end, standing apart from it.
    { line: [[0.09, 0.34], [0.18, 0.34], [0.18, 0.62], [0.09, 0.62], [0.09, 0.34]], width: 0.036, part: 'slice' },
    { line: [[0.09, 0.62], [0.21, 0.75], [0.3, 0.75], [0.18, 0.62]], width: 0.034, part: 'slice' },
    { line: [[0.3, 0.75], [0.3, 0.47], [0.18, 0.34]], width: 0.034, part: 'slice' },
    // The dish.
    { line: [[0.03, 0.3], [0.97, 0.3], [0.9, 0.21], [0.8, 0.17], [0.2, 0.17], [0.1, 0.21], [0.03, 0.3]], width: 0.042 },
  ],
  motion: { kind: 'shift', seconds: 2.8, x: -0.03, part: 'slice' },
};
