import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const FINGERS = [0.53, 0.41, 0.29, 0.17];

export const thumbsUp: Shape = {
  id: 'thumbs-up',
  label: 'Thumbs up',
  family: 'good news',
  keywords: ['thumbs up', 'sounds good', 'good job', 'great job', 'nice work', 'you got it'],
  outline: [
    // The cuff.
    { line: rounded(0.05, 0.1, 0.23, 0.6, 0.03), width: 0.04 },
    // Up the thumb and down to the knuckles.
    { line: [[0.23, 0.55], [0.34, 0.57], [0.44, 0.74], [0.45, 0.89], [0.5, 0.94], [0.57, 0.93], [0.62, 0.86], [0.62, 0.74], [0.58, 0.59], [0.87, 0.59]], width: 0.042 },
    ...FINGERS.map((y): Piece => ({ arc: [0.87, y, 0.06, -90, 90], width: 0.042 })),
    ...FINGERS.slice(1).map((y): Piece => ({ line: [[0.64, y + 0.06], [0.87, y + 0.06]], width: 0.028 })),
    { line: [[0.87, 0.11], [0.4, 0.11], [0.23, 0.16]], width: 0.042 },
  ],
  motion: { kind: 'shift', seconds: 2.4, y: 0.05 },
};
