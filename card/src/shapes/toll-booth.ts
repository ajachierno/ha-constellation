import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HINGE: XY = [0.6, 0.32];
/** The word on the roof, in strokes. */
const letters: Piece[] = (
  [
    [[0.09, 0.9], [0.19, 0.9]],
    [[0.14, 0.9], [0.14, 0.76]],
    [[0.23, 0.76], [0.23, 0.9], [0.32, 0.9], [0.32, 0.76], [0.23, 0.76]],
    [[0.37, 0.9], [0.37, 0.76], [0.45, 0.76]],
    [[0.49, 0.9], [0.49, 0.76], [0.57, 0.76]],
  ] as const
).map((line) => ({ line, width: 0.025, weight: 1.3 }));

export const tollBooth: Shape = {
  id: 'toll-booth',
  label: 'Toll booth',
  family: 'travel',
  keywords: ['toll booth', 'toll booths', 'tollbooth', 'toll road', 'toll roads', 'toll plaza', 'pay the toll', 'tolls', 'turnpike'],
  outline: [
    { line: [[0.03, 0.69], [0.63, 0.69], [0.63, 0.97], [0.03, 0.97], [0.03, 0.69]], width: 0.04 },
    ...letters,
    // The booth, its window and its door.
    { line: [[0.1, 0.68], [0.1, 0.06], [0.48, 0.06], [0.48, 0.68]], width: 0.042 },
    { line: [[0.17, 0.38], [0.41, 0.38], [0.41, 0.6], [0.17, 0.6], [0.17, 0.38]], width: 0.025 },
    { line: [[0.1, 0.3], [0.48, 0.3]], width: 0.022 },
    // The barrier.
    { line: [[0.57, 0.06], [0.57, 0.4], [0.65, 0.4], [0.65, 0.06]], width: 0.032 },
    { line: [HINGE, [0.98, 0.52]], width: 0.05, weight: 1.4 },
    { line: [[0.03, 0.05], [0.97, 0.05]], width: 0.03 },
    { fill: disc(0.61, 0.47, 0.035), weight: 2, part: 'light' },
  ],
  motion: { kind: 'signal', parts: ['light'], seconds: 1.8, low: 0.1 },
};
