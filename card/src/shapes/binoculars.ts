import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const binoculars: Shape = {
  id: 'binoculars',
  label: 'Binoculars',
  family: 'tools',
  keywords: ['binoculars', 'pair of binoculars', 'bird watching', 'birdwatching', 'bird watcher', 'opera glasses', 'whale watching'],
  outline: [
    // The eyepieces, the barrels and the wide front lenses.
    ...mirrored(rounded(0.2, 0.83, 0.41, 0.94, 0.03), { width: 0.04 }),
    ...mirrored([[0.23, 0.83], [0.2, 0.68], [0.08, 0.31]], { width: 0.044 }),
    ...mirrored([[0.39, 0.83], [0.42, 0.68], [0.42, 0.31]], { width: 0.044 }),
    ...mirrored(rounded(0.04, 0.08, 0.44, 0.31, 0.05), { width: 0.044 }),
    ...mirrored([[0.12, 0.17], [0.36, 0.17]], { width: 0.022 }),
    // The bridge and the focus wheel.
    { line: [[0.42, 0.66], [0.58, 0.66]], width: 0.036 },
    { line: [[0.42, 0.44], [0.58, 0.44]], width: 0.036 },
    { line: rounded(0.46, 0.49, 0.54, 0.61, 0.02), width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 4.6, degrees: 28 },
};
