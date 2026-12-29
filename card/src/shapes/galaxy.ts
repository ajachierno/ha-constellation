import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = (24 * Math.PI) / 180;
/** A point on the flat of the galaxy, seen from the side a little and tipped. */
const at = (radius: number, degrees: number): XY => {
  const [x, y] = around([0, 0], radius, degrees);
  return [0.5 + x * Math.cos(TILT) - y * 0.56 * Math.sin(TILT), 0.5 + x * Math.sin(TILT) + y * 0.56 * Math.cos(TILT)];
};
const arm = (from: number, turn: number, start: number, width: number): Piece => ({
  line: Array.from({ length: 49 }, (_, i) => at(start + (0.49 - start) * (i / 48) ** 1.1, from - (i / 48) * turn)),
  width,
});
const star = (x: number, y: number, radius: number, part: string): Piece => ({ fill: disc(x, y, radius), weight: 2.4, part });

export const galaxy: Shape = {
  id: 'galaxy',
  label: 'Spiral galaxy',
  family: 'data',
  keywords: ['milky way', 'spiral galaxy', 'spiral galaxies', 'andromeda', 'our galaxy', 'nearest galaxy', 'intergalactic', 'light years away', 'the universe'],
  except: ['center of the universe', 'centre of the universe', 'miss universe'],
  outline: [
    { fill: Array.from({ length: 24 }, (_, i) => at(0.1, i * 15)), weight: 1.3 },
    arm(0, 400, 0.1, 0.05),
    arm(180, 400, 0.1, 0.05),
    star(0.14, 0.84, 0.026, 'star1'),
    star(0.4, 0.93, 0.018, 'star2'),
    star(0.86, 0.16, 0.026, 'star3'),
    star(0.6, 0.07, 0.018, 'star4'),
  ],
  motion: [
    { kind: 'rock', seconds: 7, degrees: 9 },
    { kind: 'signal', parts: ['star1', 'star3', 'star2', 'star4'], seconds: 3.2, low: 0.25 },
  ],
};
