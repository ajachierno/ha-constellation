import type { Piece, Shape, XY } from './shape';

/** Draws a mask about its own middle, then tilts it and puts it in place. */
const place = ([cx, cy]: XY, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return (points: readonly XY[]): XY[] =>
    points.map(([x, y]): XY => [cx + x * Math.cos(angle) - y * Math.sin(angle), cy + x * Math.sin(angle) + y * Math.cos(angle)]);
};
const bend = (left: number, right: number, y: number, rise: number): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => [left + ((right - left) * i) / 12, y + rise * Math.sin((i * Math.PI) / 12)]);

const FACE: readonly XY[] = [
  ...bend(-0.2, 0.2, 0.27, -0.045),
  [0.21, 0.1], [0.2, -0.03], [0.165, -0.14], [0.105, -0.23], [0.04, -0.28], [0, -0.29],
  [-0.04, -0.28], [-0.105, -0.23], [-0.165, -0.14], [-0.2, -0.03], [-0.21, 0.1], [-0.2, 0.27],
];
const comedy = place([0.265, 0.62], 8);
const tragedy = place([0.735, 0.38], -8);
const mask = (put: typeof comedy, part: string, features: readonly XY[][]): Piece[] => [
  { line: put(FACE), width: 0.038, part },
  ...features.map((points): Piece => ({ line: put(points), width: 0.032, weight: 1.2, part })),
];

export const theatreMasks: Shape = {
  id: 'theatre-masks',
  label: 'Theatre masks',
  family: 'media',
  keywords: ['theatre', 'comedy', 'tragedy', 'drama', 'broadway', 'stage play', 'school play', 'actor', 'actors', 'actress'],
  except: ['bad actor', 'bad actors', 'threat actor', 'threat actors'],
  outline: [
    ...mask(comedy, 'comedy', [
      bend(-0.145, -0.045, 0.085, 0.055),
      bend(0.045, 0.145, 0.085, 0.055),
      [...bend(-0.125, 0.125, -0.045, -0.03), ...bend(-0.125, 0.125, -0.045, -0.15).reverse()],
    ]),
    ...mask(tragedy, 'tragedy', [
      [[-0.15, 0.06], [-0.1, 0.1], [-0.045, 0.13]],
      [[0.15, 0.06], [0.1, 0.1], [0.045, 0.13]],
      [...bend(-0.115, 0.115, -0.135, 0.115), ...bend(-0.115, 0.115, -0.135, 0.025).reverse()],
    ]),
  ],
  motion: [
    { kind: 'bob', part: 'comedy', seconds: 2.6, y: 0.025 },
    { kind: 'bob', part: 'tragedy', seconds: 2.6, y: -0.025 },
  ],
};
