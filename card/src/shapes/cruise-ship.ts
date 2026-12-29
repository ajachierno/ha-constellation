import type { Piece, Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.022 * Math.sin(x * 26)];
  });

/** Rows of cabins between these two ends of each deck. */
const decks = [[0.09, 0.85, 0.43], [0.12, 0.78, 0.54], [0.15, 0.71, 0.65]] as const;

/** Deck upon deck of cabins, a raked bow and a swept funnel. */
export const cruiseShip: Shape = {
  id: 'cruise-ship',
  label: 'Cruise ship',
  family: 'travel',
  keywords: ['cruise ship', 'cruise ships', 'cruise liner', 'cruise liners', 'ocean liner', 'cruise line', 'cruise lines', 'on a cruise', 'your cruise', 'the cruise', 'caribbean cruise', 'cruise vacation'],
  except: ['on a cruise missile', 'the cruise control', 'the cruise missile', 'your cruise control'],
  outline: [
    { line: [[0.09, 0.18], [0.03, 0.4], [0.84, 0.4], [0.99, 0.48], [0.84, 0.18], [0.09, 0.18]], width: 0.045, part: 'ship' },
    { line: [[0.07, 0.3], [0.9, 0.3]], width: 0.02, part: 'ship' },
    ...decks.flatMap(([left, right, base]): Piece[] => [
      { line: [[left, base - 0.03], [left, base + 0.08], [right - 0.03, base + 0.08], [right + 0.02, base - 0.03]], width: 0.03, part: 'ship' },
      ...Array.from({ length: Math.round((right - left - 0.06) / 0.09) }, (_, i): Piece => ({
        line: [[left + 0.045 + i * 0.09, base + 0.025], [left + 0.085 + i * 0.09, base + 0.025]],
        width: 0.032,
        weight: 1.3,
        part: 'ship',
      })),
    ]),
    { line: [[0.28, 0.74], [0.21, 0.93], [0.37, 0.93], [0.44, 0.74]], width: 0.038, part: 'ship' },
    { line: [[0.24, 0.86], [0.39, 0.86]], width: 0.026, part: 'ship' },
    { line: [[0.6, 0.74], [0.6, 0.87]], width: 0.026, part: 'ship' },
    { line: wave(0.08, 0.02, 0.98), width: 0.032, part: 'sea' },
  ],
  motion: [
    { kind: 'bob', seconds: 3.6, y: 0.015, part: 'ship' },
    { kind: 'bob', seconds: 3.6, x: 0.02, part: 'sea' },
  ],
};
