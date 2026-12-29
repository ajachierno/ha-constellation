import type { Piece, Shape, XY } from './shape';

/** The middle of the chute, from the platform to the way off. */
const CHUTE: readonly XY[] = [[0.36, 0.7], [0.43, 0.68], [0.5, 0.61], [0.7, 0.29], [0.78, 0.2], [0.86, 0.16], [0.97, 0.15]];

export const slide: Shape = {
  id: 'slide',
  label: 'Playground slide',
  family: 'good news',
  keywords: ['playground slide', 'playground slides', 'water slide', 'water slides', 'waterslide', 'waterslides', 'down the slide', 'water park', 'water parks'],
  outline: [
    // The ladder.
    { line: [[0.03, 0.05], [0.14, 0.7], [0.14, 0.88], [0.18, 0.94], [0.3, 0.94], [0.35, 0.88], [0.36, 0.7]], width: 0.04 },
    { line: [[0.19, 0.05], [0.28, 0.7]], width: 0.04 },
    ...[0.16, 0.29, 0.42, 0.55].map((y): Piece => ({ line: [[0.03 + (y - 0.05) * 0.169, y], [0.19 + (y - 0.05) * 0.138, y]], width: 0.032 })),
    // The platform and the leg under it.
    { line: [[0.12, 0.7], [0.38, 0.7]], width: 0.046 },
    { line: [[0.56, 0.5], [0.56, 0.05]], width: 0.034 },
    // The chute, with its raised side.
    { line: CHUTE, width: 0.044 },
    { line: CHUTE.map(([x, y], i): XY => [Math.min(0.97, x + 0.06 * (i > 0 && i < 5 ? 1 : 0)), y + 0.085]), width: 0.032 },
    { line: [[0.97, 0.15], [0.97, 0.235]], width: 0.032 },
    { line: [[0.86, 0.16], [0.86, 0.05]], width: 0.034 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 28 },
};
