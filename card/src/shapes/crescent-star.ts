import { around } from './draw';
import type { Shape, XY } from './shape';

const star: XY[] = Array.from({ length: 11 }, (_, i) => around([0.74, 0.5], i % 2 ? 0.085 : 0.21, i * 36));

export const crescentStar: Shape = {
  id: 'crescent-star',
  label: 'Crescent and star',
  family: 'good news',
  keywords: [
    ...['crescent and star', 'star and crescent', 'ramadan mubarak', 'ramadan kareem', 'eid mubarak', 'happy eid'],
    ...['eid al fitr', 'eid al adha', 'iftar', 'suhoor'],
  ],
  outline: [
    // The edge of one circle, and the bite another takes out of it.
    { arc: [0.47, 0.5, 0.44, 38.9, 321.1], width: 0.05 },
    { arc: [0.593, 0.5, 0.353, 51.5, 308.5], width: 0.045 },
    { line: star, width: 0.034, weight: 1.2, part: 'star' },
    { fill: star, weight: 0.5, part: 'star' },
  ],
  motion: { kind: 'pulse', part: 'star', centre: [0.74, 0.5], seconds: 2.4, amount: 0.09 },
};
