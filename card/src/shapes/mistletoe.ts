import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A long leaf with a round end, from its stalk, `turn` degrees round from the right. */
const leaf = ([x, y]: XY, length: number, width: number, turn: number): XY[] => {
  const a = (turn * Math.PI) / 180;
  return Array.from({ length: 25 }, (_, i): XY => {
    const t = (i / 24) * Math.PI * 2;
    const along = ((1 - Math.cos(t)) / 2) * length;
    // Widest past the middle.
    const across = Math.sin(t) * width * (0.55 + (0.45 * along) / length);
    return [x + along * Math.cos(a) - across * Math.sin(a), y + along * Math.sin(a) + across * Math.cos(a)];
  });
};

export const mistletoe: Shape = {
  id: 'mistletoe',
  label: 'Mistletoe',
  family: 'good news',
  keywords: ['mistletoe', 'under the mistletoe', 'sprig of mistletoe'],
  outline: [
    // The bow it hangs by.
    ...mirrored([[0.5, 0.82], [0.38, 0.93], [0.27, 0.92], [0.27, 0.78], [0.38, 0.75], [0.5, 0.82]], { width: 0.034 }),
    { line: [[0.5, 0.98], [0.5, 0.27]], width: 0.034 },
    ...mirrored(leaf([0.5, 0.62], 0.5, 0.125, 205), { width: 0.042 }),
    ...mirrored([[0.46, 0.6], [0.16, 0.46]], { width: 0.02 }),
    ...mirrored([[0.5, 0.6], [0.44, 0.42]], { width: 0.024 }),
    // The berries.
    ...([[0.41, 0.33], [0.59, 0.33], [0.5, 0.18]] as const).flatMap(([x, y]): Piece[] => [
      { arc: [x, y, 0.08, 0, 360], width: 0.034 },
      { fill: disc(x, y, 0.04), weight: 1.2 },
    ]),
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 8 },
};
