import type { Piece, Shape } from './shape';

/** The middle and the height of each finger, without the round tip. */
const FINGERS = [[0.36, 0.76], [0.48, 0.86], [0.6, 0.83], [0.72, 0.71]] as const;
const HALF = 0.06;

export const wavingHand: Shape = {
  id: 'waving-hand',
  label: 'Waving hand',
  family: 'good news',
  keywords: ['hello there', 'hi there', 'goodbye', 'good bye', 'bye for now', 'see you later', 'see you soon', 'welcome back', 'nice to meet you'],
  outline: [
    ...FINGERS.map(([x, y]): Piece => ({ arc: [x, y, HALF, 0, 180], width: 0.04 })),
    // Between the fingers.
    { line: [[0.42, 0.86], [0.42, 0.52]], width: 0.034 },
    { line: [[0.54, 0.86], [0.54, 0.52]], width: 0.034 },
    { line: [[0.66, 0.83], [0.66, 0.52]], width: 0.034 },
    { line: [[0.78, 0.71], [0.78, 0.32], [0.74, 0.2], [0.68, 0.13], [0.68, 0.04], [0.42, 0.04], [0.42, 0.13]], width: 0.04 },
    // The thumb.
    { line: [[0.3, 0.76], [0.3, 0.42], [0.2, 0.52], [0.13, 0.54], [0.08, 0.49], [0.1, 0.42], [0.3, 0.2], [0.42, 0.13]], width: 0.04 },
    // It moves.
    { arc: [0.52, 0.45, 0.46, 18, 42], width: 0.026 },
    { arc: [0.52, 0.45, 0.46, 132, 156], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 1.3, degrees: 16 },
};
