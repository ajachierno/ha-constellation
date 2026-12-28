import type { Piece, Shape } from './shape';

const bubbles = ([[0.29, 0.2], [0.41, 0.36], [0.53, 0.24]] as const).map(
  ([x, y], i): Piece => ({ arc: [x, y, 0.032, 0, 360], width: 0.02, weight: 1.4, part: `bubble${i + 1}` }),
);

export const beer: Shape = {
  id: 'beer',
  label: 'Beer',
  family: 'good news',
  keywords: ['beer', 'beers', 'brewery', 'pint of beer', 'lager', 'ale'],
  weak: ['pint', 'pints'],
  outline: [
    { line: [[0.13, 0.62], [0.13, 0.1], [0.17, 0.06], [0.65, 0.06], [0.69, 0.1], [0.69, 0.62]], width: 0.045 },
    { line: [[0.69, 0.54], [0.82, 0.54], [0.89, 0.5], [0.92, 0.43], [0.92, 0.29], [0.89, 0.22], [0.82, 0.18], [0.69, 0.18]], width: 0.045 },
    // The head, which spills over one side.
    { arc: [0.18, 0.72, 0.11, 95, 270], width: 0.04 },
    { arc: [0.31, 0.81, 0.125, 25, 175], width: 0.04 },
    { arc: [0.52, 0.81, 0.115, 0, 150], width: 0.04 },
    { arc: [0.65, 0.72, 0.11, -90, 90], width: 0.04 },
    { line: [[0.18, 0.61], [0.28, 0.61], [0.29, 0.52], [0.33, 0.49], [0.37, 0.52], [0.38, 0.61], [0.65, 0.61]], width: 0.036 },
    ...bubbles,
  ],
  motion: { kind: 'fall', parts: ['bubble2', 'bubble1', 'bubble3'], seconds: 2.6, distance: -0.1 },
};
