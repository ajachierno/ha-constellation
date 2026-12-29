import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const CORNER: XY = [0.03, 0.97];
const SPOKES = [0, -22.5, -45, -67.5, -90];
/** A thread from spoke to spoke, which sags towards the corner between them. */
const thread = (r: number): XY[] =>
  Array.from({ length: 33 }, (_, i) => around(CORNER, r * (1 - 0.16 * Math.sin(((i % 8) / 8) * Math.PI)), (-90 * i) / 32));

export const cobweb: Shape = {
  id: 'cobweb',
  label: 'Cobweb',
  family: 'home',
  keywords: ['cobwebs', 'cobweb', 'spiderweb', 'spiderwebs', 'spider silk', 'web in the corner', 'webs in the corner', 'spun a web'],
  outline: [
    ...SPOKES.map((degrees): Piece => ({ line: [CORNER, around(CORNER, 0.93, degrees)], width: degrees % 90 ? 0.028 : 0.04 })),
    ...[0.26, 0.45, 0.64, 0.84].map((r): Piece => ({ line: thread(r), width: 0.026 })),
    // A small spider on a thread of its own.
    { line: [[0.8, 0.66], [0.8, 0.26]], width: 0.018, part: 'spider' },
    { fill: disc(0.8, 0.2, 0.055), weight: 1.6, part: 'spider' },
    ...[-1, 1].flatMap((side) =>
      [0.05, 0, -0.05].map((up): Piece => ({
        line: [[0.8 + side * 0.05, 0.2 + up * 0.5], [0.8 + side * 0.11, 0.22 + up * 1.3], [0.8 + side * 0.14, 0.17 + up * 1.6]],
        width: 0.018,
        part: 'spider',
      })),
    ),
  ],
  motion: { kind: 'bob', part: 'spider', seconds: 3.2, y: 0.03 },
};
