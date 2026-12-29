import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.022 * Math.sin(x * 26)];
  });

/** A car on the deck, seen from the side. */
const parked = (x: number): Piece[] => [
  { line: [[x, 0.38], [x, 0.45], [x + 0.05, 0.47], [x + 0.09, 0.54], [x + 0.19, 0.54], [x + 0.23, 0.47], [x + 0.28, 0.45], [x + 0.28, 0.38], [x, 0.38]], width: 0.026, weight: 1.2, part: 'ship' },
  ...[x + 0.07, x + 0.21].map((at): Piece => ({ fill: disc(at, 0.375, 0.026), weight: 1.8, part: 'ship' })),
];

/** A car ferry: the same at both ends, with ramps up and cars on its open deck. */
export const ferry: Shape = {
  id: 'ferry',
  label: 'Ferry',
  family: 'travel',
  keywords: ['ferry', 'ferries', 'ferry boat', 'ferry boats', 'car ferry', 'ferry ride', 'ferry crossing', 'ferry terminal', 'ferry service', 'ferry schedule', 'next ferry', 'take the ferry'],
  outline: [
    { line: [[0.02, 0.5], [0.12, 0.33], [0.88, 0.33], [0.98, 0.5]], width: 0.045, part: 'ship' },
    { line: [[0.12, 0.33], [0.2, 0.2], [0.8, 0.2], [0.88, 0.33]], width: 0.045, part: 'ship' },
    ...parked(0.19),
    ...parked(0.53),
    { line: [[0.12, 0.62], [0.88, 0.62]], width: 0.042, part: 'ship' },
    ...[0.15, 0.5, 0.85].map((x): Piece => ({ line: [[x, 0.34], [x, 0.62]], width: 0.026, part: 'ship' })),
    { line: [[0.2, 0.62], [0.2, 0.74], [0.8, 0.74], [0.8, 0.62]], width: 0.034, part: 'ship' },
    ...[0.29, 0.43, 0.57, 0.71].map((x): Piece => ({ line: [[x - 0.03, 0.68], [x + 0.03, 0.68]], width: 0.035, weight: 1.4, part: 'ship' })),
    { line: [[0.4, 0.74], [0.42, 0.88], [0.58, 0.88], [0.6, 0.74]], width: 0.034, part: 'ship' },
    { line: [[0.5, 0.88], [0.5, 0.97]], width: 0.026, part: 'ship' },
    { line: wave(0.1, 0.02, 0.98), width: 0.032, part: 'sea' },
  ],
  motion: [
    { kind: 'bob', seconds: 3.2, y: 0.018, part: 'ship' },
    { kind: 'bob', seconds: 3.6, x: 0.02, part: 'sea' },
  ],
};
