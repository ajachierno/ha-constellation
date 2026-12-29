import { rounded } from './draw';
import type { Piece, Shape } from './shape';

export const eReader: Shape = {
  id: 'e-reader',
  label: 'Electronic reader',
  family: 'media',
  keywords: ['e-reader', 'e-readers', 'ereader', 'ebook', 'ebooks', 'e-book', 'e-books', 'digital book', 'digital books'],
  outline: [
    { line: rounded(0.15, 0.02, 0.85, 0.98, 0.07), width: 0.045 },
    { line: [[0.25, 0.2], [0.75, 0.2], [0.75, 0.89], [0.25, 0.89], [0.25, 0.2]], width: 0.024 },
    // An open book at the head of the page, and the text below it.
    { line: [[0.5, 0.79], [0.42, 0.82], [0.34, 0.8], [0.34, 0.62], [0.42, 0.64], [0.5, 0.61], [0.58, 0.64], [0.66, 0.62], [0.66, 0.8], [0.58, 0.82], [0.5, 0.79], [0.5, 0.61]], width: 0.026, weight: 1.3 },
    ...[0.51, 0.42].map((y): Piece => ({ line: [[0.33, y], [0.67, y]], width: 0.026 })),
    { line: [[0.33, 0.33], [0.54, 0.33]], width: 0.026 },
    { line: [[0.43, 0.11], [0.57, 0.11]], width: 0.036 },
  ],
  motion: { kind: 'sway', seconds: 4.4, degrees: 20 },
};
