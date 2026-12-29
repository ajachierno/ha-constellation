import type { Shape } from './shape';

export const stapler: Shape = {
  id: 'stapler',
  label: 'Stapler',
  family: 'tools',
  keywords: ['stapler', 'staplers', 'box of staples', 'stapled together', 'staple it', 'staple the pages'],
  outline: [
    // The foot, with the plate the staple closes against.
    { line: [[0.04, 0.17], [0.94, 0.17], [0.96, 0.2], [0.96, 0.27], [0.04, 0.27], [0.04, 0.17]], width: 0.042 },
    { line: [[0.09, 0.3], [0.22, 0.3]], width: 0.03 },
    // The post at the back.
    { line: [[0.94, 0.27], [0.92, 0.46]], width: 0.036 },
    // The arm, open at the front, and the magazine under it.
    { line: [[0.92, 0.44], [0.9, 0.55], [0.82, 0.62], [0.22, 0.85], [0.11, 0.86], [0.05, 0.8], [0.06, 0.72], [0.12, 0.67], [0.92, 0.4]], width: 0.045, weight: 1.2, part: 'arm' },
    { line: [[0.1, 0.67], [0.07, 0.58], [0.13, 0.55], [0.77, 0.34]], width: 0.034, part: 'arm' },
    { line: [[0.24, 0.75], [0.76, 0.56]], width: 0.022, part: 'arm' },
    // A staple on its way down.
    { line: [[0.1, 0.38], [0.1, 0.47], [0.21, 0.47], [0.21, 0.38]], width: 0.024, part: 'staple' },
  ],
  motion: { kind: 'bob', part: 'arm', seconds: 1.8, y: 0.022 },
};
