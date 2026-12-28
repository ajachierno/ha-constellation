import { disc } from './draw';
import type { Piece, Shape } from './shape';

export const submarine: Shape = {
  id: 'submarine',
  label: 'Submarine',
  family: 'travel',
  keywords: ['submarine', 'submarines', 'periscope', 'underwater'],
  outline: [
    { arc: [0.54, 0.34, 0.42, 0, 360], ry: 0.2, width: 0.045 },
    { line: [[0.42, 0.53], [0.45, 0.7], [0.66, 0.7], [0.69, 0.52]], width: 0.04 },
    { line: [[0.56, 0.7], [0.56, 0.9], [0.68, 0.9]], width: 0.04 },
    ...[0.36, 0.55, 0.74].map((x): Piece => ({ arc: [x, 0.36, 0.055, 0, 360], width: 0.028, weight: 1.2 })),
    // The screw at the stern.
    { fill: [[0.12, 0.34], [0.03, 0.5], [0.08, 0.5], [0.12, 0.34]], weight: 1.4, part: 'screw' },
    { line: [[0.12, 0.34], [0.03, 0.48], [0.09, 0.51], [0.12, 0.34], [0.09, 0.17], [0.03, 0.2], [0.12, 0.34]], width: 0.026, part: 'screw' },
    { arc: [0.27, 0.66, 0.035, 0, 360], width: 0.02, part: 'bubble1' },
    { arc: [0.18, 0.76, 0.045, 0, 360], width: 0.02, part: 'bubble2' },
    { arc: [0.3, 0.88, 0.03, 0, 360], width: 0.02, part: 'bubble3' },
    { fill: disc(0.68, 0.9, 0.03), weight: 1.4 },
  ],
  motion: [
    { kind: 'fall', parts: ['bubble3', 'bubble2', 'bubble1'], seconds: 3, distance: -0.08 },
    { kind: 'pulse', part: 'screw', centre: [0.12, 0.34], seconds: 0.7, amount: 0.12 },
    { kind: 'bob', seconds: 4, y: 0.02 },
  ],
};
