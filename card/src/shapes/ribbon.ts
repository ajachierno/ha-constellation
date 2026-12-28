import { around, mirrored } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.65];
const PLEATS = 12;
const frill = Array.from({ length: PLEATS * 6 + 1 }, (_, i): XY => {
  const at = (i / (PLEATS * 6)) * 360;
  return around(MIDDLE, 0.27 + 0.05 * Math.abs(Math.sin((at * PLEATS * Math.PI) / 360)), at);
});
const star: XY[] = Array.from({ length: 11 }, (_, i) => around(MIDDLE, i % 2 ? 0.052 : 0.12, 90 + i * 36));

export const ribbon: Shape = {
  id: 'ribbon',
  label: 'Award ribbon',
  family: 'good news',
  keywords: ['ribbon', 'ribbons', 'blue ribbon', 'rosette', 'first prize', 'runner up', 'best in show'],
  outline: [
    { line: frill, width: 0.042 },
    { arc: [...MIDDLE, 0.19, 0, 360], width: 0.028 },
    { line: star, width: 0.02 },
    { fill: star, weight: 0.8 },
    ...mirrored([[0.31, 0.4], [0.2, 0.05], [0.33, 0.12], [0.42, 0.03], [0.5, 0.32]], { width: 0.042 }),
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
