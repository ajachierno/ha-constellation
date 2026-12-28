import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The end of the antenna, where the signal comes from. */
const TIP: XY = [0.4, 0.86];
const buttons = [0.52, 0.335, 0.15].flatMap((y) => [[0.19, y], [0.37, y]] as const);

export const rf433: Shape = {
  id: 'rf-433',
  label: 'Radio remote',
  family: 'home',
  // Not "433" by itself: it would be found in 1,433 and in $433.
  keywords: ['433 mhz', '433mhz', 'rf remote', 'radio frequency'],
  weak: ['rf'],
  outline: [
    { line: rounded(0.06, 0.03, 0.5, 0.64, 0.07), width: 0.045 },
    { line: [[0.4, 0.65], TIP], width: 0.035 },
    { fill: disc(0.4, 0.86, 0.045), weight: 2 },
    ...buttons.map(([x, y]): Piece => ({ fill: disc(x, y, 0.055), weight: 1.7 })),
    ...[0.16, 0.3, 0.44].map((radius, i): Piece => ({ arc: [...TIP, radius, -58, 14], width: 0.042, weight: 1.3, part: `arc${i + 1}` })),
  ],
  motion: { kind: 'signal', parts: ['arc1', 'arc2', 'arc3'], seconds: 2.4, low: 0.12 },
};
