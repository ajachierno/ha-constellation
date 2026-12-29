import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.52];
const air = (y: number, part: string): Piece => ({
  line: Array.from({ length: 41 }, (_, i): XY => [0.05 + (i / 40) * 0.9, y + 0.035 * Math.sin((i / 40) * Math.PI * 4)]),
  width: 0.038,
  part,
});
const speck = (x: number, y: number, radius: number): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.024, part: 'specks' });

/** A dial over air with specks in it. */
export const airQuality: Shape = {
  id: 'air-quality',
  label: 'Air quality',
  family: 'weather',
  keywords: ['air quality', 'air quality index', 'air quality alert', 'aqi', 'smog', 'smoggy', 'air pollution', 'polluted air', 'particulate matter', 'particulates'],
  outline: [
    // The dial, in three bands.
    { arc: [...HUB, 0.4, 180, 128], width: 0.055 },
    { arc: [...HUB, 0.4, 116, 64], width: 0.055 },
    { arc: [...HUB, 0.4, 52, 0], width: 0.055 },
    { line: [HUB, around(HUB, 0.28, 48)], width: 0.04 },
    { fill: disc(HUB[0], HUB[1], 0.045) },
    air(0.35, 'air1'),
    air(0.09, 'air2'),
    speck(0.16, 0.22, 0.03),
    speck(0.34, 0.2, 0.045),
    speck(0.52, 0.235, 0.028),
    speck(0.68, 0.21, 0.045),
    speck(0.86, 0.23, 0.03),
  ],
  motion: [
    { kind: 'bob', part: 'air1', seconds: 3.6, x: 0.03 },
    { kind: 'bob', part: 'air2', seconds: 3.6, x: -0.03 },
    { kind: 'bob', part: 'specks', seconds: 2.8, y: 0.02 },
  ],
};
