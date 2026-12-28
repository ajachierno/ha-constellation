import { around } from './draw';
import type { Shape, XY } from './shape';

const HALF = 0.17;
/** From along and across the chain, which runs up to the right, to the square. */
const place = ([along, across]: XY): XY => [0.5 + (along - across) * Math.SQRT1_2, 0.5 + (along + across) * Math.SQRT1_2];
/** One link, open where the other passes through it. */
const end: XY[] = [[0.1, -HALF], ...Array.from({ length: 13 }, (_, i) => around([0.36, 0], HALF, -90 + i * 15)), [0.1, HALF]];

export const link: Shape = {
  id: 'link',
  label: 'Chain link',
  family: 'data',
  keywords: ['the link', 'a link', 'this link', 'links', 'url', 'web address', 'linked'],
  weak: ['link'],
  outline: [
    { line: end.map(place), width: 0.075, part: 'upper' },
    { line: end.map(([along, across]) => place([-along, across])), width: 0.075, part: 'lower' },
    { line: [place([-0.21, 0]), place([0.21, 0])], width: 0.075 },
  ],
  // The two halves pull apart a little and come together.
  motion: [
    { kind: 'shift', part: 'upper', seconds: 2.8, x: 0.03, y: 0.03 },
    { kind: 'shift', part: 'lower', seconds: 2.8, x: -0.03, y: -0.03 },
  ],
};
