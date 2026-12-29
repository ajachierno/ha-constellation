import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.32, 0.67];
const shimmer = (y: number): Piece => ({
  line: Array.from({ length: 31 }, (_, i): XY => [0.04 + (i / 30) * 0.56, y + 0.028 * Math.sin((i / 30) * Math.PI * 5)]),
  width: 0.036,
  part: 'shimmer',
});

export const heatWave: Shape = {
  id: 'heat-wave',
  label: 'Heat wave',
  family: 'weather',
  keywords: ['heat waves', 'heat wave', 'heatwave', 'heatwaves', 'extreme heat', 'excessive heat', 'heat advisory', 'heat warning', 'heat index', 'scorching', 'sweltering'],
  outline: [
    { arc: [...SUN, 0.13, 0, 360], width: 0.045 },
    ...Array.from({ length: 10 }, (_, i): Piece => ({
      line: [around(SUN, 0.19, i * 36 + 18), around(SUN, 0.28, i * 36 + 18)],
      width: 0.034,
      part: 'rays',
    })),
    shimmer(0.29),
    shimmer(0.18),
    shimmer(0.07),
    // The thermometer, nearly full.
    { arc: [0.81, 0.18, 0.13, 118, 422], width: 0.04 },
    { line: [[0.749, 0.295], [0.749, 0.88]], width: 0.04 },
    { arc: [0.81, 0.88, 0.061, 180, 0], width: 0.04 },
    { line: [[0.871, 0.88], [0.871, 0.295]], width: 0.04 },
    { line: [[0.81, 0.2], [0.81, 0.8]], width: 0.034 },
    { fill: disc(0.81, 0.18, 0.06) },
  ],
  motion: [
    { kind: 'pulse', part: 'rays', centre: SUN, seconds: 2.4, amount: 0.07 },
    { kind: 'bob', part: 'shimmer', seconds: 3, x: 0.02 },
  ],
};
