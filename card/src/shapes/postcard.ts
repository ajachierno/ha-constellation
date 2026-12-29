import type { Piece, Shape } from './shape';

/** The back of a postcard: a message, an address and a stamp. */
export const postcard: Shape = {
  id: 'postcard',
  label: 'Postcard',
  family: 'mail',
  keywords: ['postcard', 'postcards', 'picture postcard', 'wish you were here', 'postage stamp', 'postage stamps', 'stamp collection'],
  outline: [
    { line: [[0.03, 0.18], [0.97, 0.18], [0.97, 0.82], [0.03, 0.82], [0.03, 0.18]], width: 0.045, weight: 1.2 },
    { line: [[0.5, 0.26], [0.5, 0.74]], width: 0.026 },
    // The message, by hand.
    ...[0.68, 0.55, 0.42, 0.3].map((y, i): Piece => ({
      line: Array.from({ length: i === 3 ? 6 : 10 }, (_, k) => [0.1 + k * 0.036, y + (k % 2 ? 0.024 : -0.012)] as const),
      width: 0.022,
    })),
    // The stamp, with a hill on it, and the postmark.
    { line: [[0.77, 0.53], [0.91, 0.53], [0.91, 0.75], [0.77, 0.75], [0.77, 0.53]], width: 0.028 },
    { line: [[0.79, 0.57], [0.84, 0.65], [0.89, 0.57]], width: 0.022 },
    ...[0.7, 0.64, 0.58].map((y): Piece => ({ line: [[0.56, y], [0.61, y + 0.02], [0.66, y], [0.71, y + 0.02], [0.75, y]], width: 0.018 })),
    // The address.
    { line: [[0.57, 0.42], [0.91, 0.42]], width: 0.026 },
    { line: [[0.57, 0.34], [0.91, 0.34]], width: 0.026 },
    { line: [[0.57, 0.26], [0.78, 0.26]], width: 0.026 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 26 },
};
