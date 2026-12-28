import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const FINGERS = [0.47, 0.59, 0.71, 0.83];

export const thumbsDown: Shape = {
  id: 'thumbs-down',
  label: 'Thumbs down',
  family: 'warning',
  keywords: ['thumbs down', 'bad idea', 'terrible idea', 'bad reviews'],
  except: ['not a bad idea'],
  outline: [
    // The cuff.
    { line: rounded(0.05, 0.4, 0.23, 0.9, 0.03), width: 0.04 },
    // Down the thumb and up to the knuckles.
    { line: [[0.23, 0.45], [0.34, 0.43], [0.44, 0.26], [0.45, 0.11], [0.5, 0.06], [0.57, 0.07], [0.62, 0.14], [0.62, 0.26], [0.58, 0.41], [0.87, 0.41]], width: 0.042 },
    ...FINGERS.map((y): Piece => ({ arc: [0.87, y, 0.06, -90, 90], width: 0.042 })),
    ...FINGERS.slice(1).map((y): Piece => ({ line: [[0.64, y - 0.06], [0.87, y - 0.06]], width: 0.028 })),
    { line: [[0.87, 0.89], [0.4, 0.89], [0.23, 0.84]], width: 0.042 },
  ],
  motion: { kind: 'shift', seconds: 2.4, y: -0.05 },
};
