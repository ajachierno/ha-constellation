import { mirrored } from './draw';
import type { Shape } from './shape';

export const lungs: Shape = {
  id: 'lungs',
  label: 'Lungs',
  family: 'data',
  keywords: ['lung', 'lungs', 'breathe in', 'breathe out', 'breathing', 'respiratory', 'asthma', 'inhaler', 'pneumonia', 'bronchitis'],
  weak: ['breathe', 'breath', 'breaths'],
  outline: [
    // The two lobes.
    ...mirrored(
      [
        [0.41, 0.56], [0.4, 0.68], [0.36, 0.78], [0.3, 0.82], [0.23, 0.78], [0.16, 0.67], [0.1, 0.52], [0.06, 0.36],
        [0.05, 0.2], [0.07, 0.1], [0.13, 0.08], [0.22, 0.13], [0.33, 0.18], [0.4, 0.24], [0.42, 0.33], [0.41, 0.56],
      ],
      { width: 0.046 },
    ),
    // The windpipe and its branches.
    { line: [[0.5, 0.97], [0.5, 0.64]], width: 0.06 },
    ...mirrored([[0.5, 0.64], [0.4, 0.54], [0.29, 0.47], [0.2, 0.32]], { width: 0.034 }),
    ...mirrored([[0.29, 0.47], [0.31, 0.3]], { width: 0.026 }),
    ...mirrored([[0.29, 0.47], [0.27, 0.62]], { width: 0.026 }),
  ],
  motion: { kind: 'pulse', seconds: 4, amount: 0.08 },
};
