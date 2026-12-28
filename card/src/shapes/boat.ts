import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.022 * Math.sin(x * 26)];
  });

export const boat: Shape = {
  id: 'boat',
  label: 'Boat',
  family: 'travel',
  keywords: ['boat', 'boats', 'cruise ship', 'ferry', 'yacht', 'motorboat', 'boating'],
  // "It will ship tomorrow" has nothing to do with the sea.
  weak: ['ship', 'ships', 'cruise'],
  outline: [
    { line: [[0.16, 0.2], [0.04, 0.46], [0.96, 0.46], [0.8, 0.2]], width: 0.045, part: 'ship' },
    { line: [[0.16, 0.46], [0.16, 0.62], [0.76, 0.62], [0.82, 0.46]], width: 0.036, part: 'ship' },
    { line: [[0.26, 0.62], [0.26, 0.76], [0.62, 0.76], [0.66, 0.62]], width: 0.036, part: 'ship' },
    { line: [[0.36, 0.76], [0.34, 0.95], [0.5, 0.95], [0.5, 0.76]], width: 0.036, part: 'ship' },
    { line: [[0.35, 0.87], [0.5, 0.87]], width: 0.025, part: 'ship' },
    ...[0.28, 0.42, 0.56, 0.69].map((x): Piece => ({ fill: disc(x, 0.54, 0.024), weight: 1.6, part: 'ship' })),
    { line: wave(0.17, 0.02, 0.98), width: 0.03, part: 'sea1' },
    { line: wave(0.06, 0.14, 0.86), width: 0.025, part: 'sea2' },
  ],
  motion: [
    { kind: 'bob', seconds: 3, y: 0.025, part: 'ship' },
    { kind: 'bob', seconds: 3.6, x: 0.02, part: 'sea1' },
    { kind: 'bob', seconds: 3, x: 0.04, part: 'sea2' },
  ],
};
