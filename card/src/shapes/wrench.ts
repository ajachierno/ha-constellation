import type { Shape } from './shape';

export const wrench: Shape = {
  id: 'wrench',
  label: 'Wrench',
  family: 'tools',
  keywords: ['wrench', 'repair', 'repairs'],
  weak: ['tools'],
  outline: [
    // The open jaw at the top right, then the handle and the ring at the other end.
    { arc: [0.74, 0.74, 0.22, 85, 365], width: 0.04 },
    { line: [[0.759, 0.959], [0.72, 0.8], [0.8, 0.72], [0.959, 0.759]], width: 0.04 },
    { line: [[0.53, 0.64], [0.2, 0.31]], width: 0.035 },
    { line: [[0.64, 0.53], [0.31, 0.2]], width: 0.035 },
    { arc: [0.19, 0.19, 0.16, 0, 360], width: 0.04 },
    { arc: [0.19, 0.19, 0.07, 0, 360], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 24 },
};
