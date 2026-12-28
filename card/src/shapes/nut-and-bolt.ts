import type { Piece, Shape } from './shape';

const threads = [0.62, 0.54, 0.17, 0.09].map((y): Piece => ({ line: [[0.37, y - 0.025], [0.63, y + 0.025]], width: 0.026 }));

export const nutAndBolt: Shape = {
  id: 'nut-and-bolt',
  label: 'Nut and bolt',
  family: 'tools',
  keywords: ['nut and bolt', 'nuts and bolts', 'lug nut', 'lug nuts', 'hardware store', 'tighten the bolts', 'loose bolt'],
  weak: ['bolt', 'bolts'],
  outline: [
    // The head, seen from the side.
    { line: [[0.2, 0.76], [0.2, 0.92], [0.27, 0.97], [0.73, 0.97], [0.8, 0.92], [0.8, 0.76], [0.2, 0.76]], width: 0.045 },
    { line: [[0.38, 0.76], [0.38, 0.95]], width: 0.028 },
    { line: [[0.62, 0.76], [0.62, 0.95]], width: 0.028 },
    { line: [[0.37, 0.76], [0.37, 0.46]], width: 0.04 },
    { line: [[0.63, 0.76], [0.63, 0.46]], width: 0.04 },
    { line: [[0.37, 0.24], [0.37, 0.06], [0.41, 0.02], [0.59, 0.02], [0.63, 0.06], [0.63, 0.24]], width: 0.04 },
    ...threads,
    // The nut.
    { line: [[0.17, 0.27], [0.17, 0.43], [0.22, 0.46], [0.78, 0.46], [0.83, 0.43], [0.83, 0.27], [0.78, 0.24], [0.22, 0.24], [0.17, 0.27]], width: 0.045, part: 'nut' },
    { line: [[0.37, 0.24], [0.37, 0.46]], width: 0.028, part: 'nut' },
    { line: [[0.63, 0.24], [0.63, 0.46]], width: 0.028, part: 'nut' },
  ],
  motion: { kind: 'shift', part: 'nut', seconds: 3.2, y: 0.08 },
};
