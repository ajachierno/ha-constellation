import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = (28 * Math.PI) / 180;
const EYE: XY = [0.07, 0.44];
/** A point `along` the tube from the eyepiece, and `off` to its left. */
const at = (along: number, off: number): XY => [
  EYE[0] + along * Math.cos(TILT) - off * Math.sin(TILT),
  EYE[1] + along * Math.sin(TILT) + off * Math.cos(TILT),
];
/** One section of the tube. */
const section = (from: number, to: number, half: number, width: number): Piece => ({
  line: [at(from, half), at(to, half), at(to, -half), at(from, -half), at(from, half)],
  width,
});
const star = (x: number, y: number, size: number, part: string): Piece => ({
  line: Array.from({ length: 9 }, (_, i) => around([x, y], i % 2 ? size * 0.35 : size, 90 + i * 45)),
  width: 0.022,
  weight: 1.4,
  part,
});
const MOUNT = at(0.4, -0.1);

/** A telescope on a tripod, turned up to the stars. */
export const telescope: Shape = {
  id: 'telescope',
  label: 'Telescope',
  family: 'data',
  keywords: ['telescope', 'telescopes', 'stargazing', 'observatory', 'astronomer', 'astronomers', 'night sky', 'galaxy', 'galaxies', 'constellations'],
  except: ['samsung galaxy', 'galaxy tab', 'galaxy phone'],
  outline: [
    section(0, 0.1, 0.045, 0.034),
    section(0.1, 0.52, 0.08, 0.042),
    section(0.52, 0.78, 0.115, 0.045),
    { fill: disc(...MOUNT, 0.035), weight: 1.4 },
    { line: [MOUNT, [0.24, 0.04]], width: 0.04 },
    { line: [MOUNT, [0.49, 0.04]], width: 0.034 },
    { line: [MOUNT, [0.74, 0.04]], width: 0.04 },
    star(0.9, 0.93, 0.065, 'star1'),
    star(0.34, 0.88, 0.075, 'star2'),
    star(0.91, 0.52, 0.055, 'star3'),
  ],
  motion: { kind: 'signal', parts: ['star1', 'star2', 'star3'], seconds: 2.6, low: 0.2 },
};
