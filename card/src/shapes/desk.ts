import type { Piece, Shape } from './shape';

/** Light under the lamp's shade. */
const beams = ([[0.36, 0.33], [0.43, 0.43], [0.5, 0.53]] as const).map(
  ([from, to]): Piece => ({ line: [[from, 0.68], [to, 0.6]], width: 0.022, part: 'light' }),
);

export const desk: Shape = {
  id: 'desk',
  label: 'Desk',
  family: 'home',
  keywords: ['standing desk', 'at your desk', 'desk is', 'desks', 'workspace', 'home office'],
  weak: ['desk'],
  outline: [
    { line: [[0.03, 0.5], [0.97, 0.5]], width: 0.06 },
    { line: [[0.1, 0.5], [0.1, 0.06]], width: 0.05 },
    // The drawers.
    { line: [[0.58, 0.5], [0.58, 0.06], [0.91, 0.06], [0.91, 0.5]], width: 0.045 },
    { line: [[0.58, 0.355], [0.91, 0.355]], width: 0.03 },
    { line: [[0.58, 0.21], [0.91, 0.21]], width: 0.03 },
    ...[0.43, 0.283, 0.135].map((y): Piece => ({ line: [[0.7, y], [0.79, y]], width: 0.032 })),
    // The lamp.
    { line: [[0.12, 0.54], [0.28, 0.54]], width: 0.04 },
    { line: [[0.2, 0.54], [0.16, 0.74], [0.36, 0.9]], width: 0.035 },
    { line: [[0.36, 0.9], [0.31, 0.72], [0.55, 0.72], [0.45, 0.88], [0.36, 0.9]], width: 0.035 },
    ...beams,
    // Books.
    { line: [[0.66, 0.53], [0.66, 0.78], [0.74, 0.78], [0.74, 0.53]], width: 0.03 },
    { line: [[0.74, 0.72], [0.82, 0.72], [0.82, 0.53]], width: 0.03 },
  ],
  motion: { kind: 'signal', parts: ['light'], seconds: 2.8, low: 0.25 },
};
