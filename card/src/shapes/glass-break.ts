import type { Piece, Shape, XY } from './shape';

/** Where the pane was hit is a hole, and the cracks run from its corners to the frame. */
const HOLE: XY[] = [[0.27, 0.6], [0.34, 0.57], [0.42, 0.62], [0.41, 0.52], [0.46, 0.45], [0.36, 0.45], [0.29, 0.38], [0.27, 0.48], [0.2, 0.52], [0.27, 0.6]];
const CRACKS: XY[][] = [
  [[0.27, 0.6], [0.2, 0.7], [0.21, 0.79], [0.13, 0.92]],
  [[0.42, 0.62], [0.46, 0.73], [0.53, 0.78], [0.56, 0.92]],
  [[0.46, 0.45], [0.55, 0.42], [0.58, 0.34], [0.66, 0.3]],
  [[0.29, 0.38], [0.32, 0.27], [0.28, 0.2], [0.31, 0.08]],
  [[0.2, 0.52], [0.12, 0.47], [0.1, 0.4], [0.03, 0.37]],
];
const waves = [0.1, 0.2, 0.3].map((radius, i): Piece => ({ arc: [0.68, 0.5, radius, -45, 45], width: 0.036, weight: 1.2, part: `wave${i + 1}` }));

export const glassBreak: Shape = {
  id: 'glass-break',
  label: 'Glass break sensor',
  family: 'warning',
  keywords: ['glass break', 'glass break sensor', 'glass break sensors', 'glass break detector', 'breaking glass', 'glass breaking', 'broken glass', 'broken window', 'shattered glass', 'cracked glass'],
  outline: [
    { line: [[0.03, 0.08], [0.03, 0.92], [0.66, 0.92], [0.66, 0.08], [0.03, 0.08]], width: 0.046 },
    { line: HOLE, width: 0.032 },
    ...CRACKS.map((line): Piece => ({ line, width: 0.028 })),
    ...waves,
  ],
  motion: { kind: 'signal', parts: ['wave1', 'wave2', 'wave3'], seconds: 1.6, low: 0.12 },
};
