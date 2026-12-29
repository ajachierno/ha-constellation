import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.4];
/** Figures as strokes in a box one wide and two high. */
const FIGURES: Readonly<Record<string, readonly XY[]>> = {
  0: [[0, 0], [1, 0], [1, 2], [0, 2], [0, 0]],
  1: [[0.5, 0], [0.5, 2]],
  2: [[0, 2], [1, 2], [1, 1], [0, 1], [0, 0], [1, 0]],
  4: [[0, 2], [0, 1], [1, 1], [1, 2], [1, 0]],
  5: [[1, 2], [0, 2], [0, 1], [1, 1], [1, 0], [0, 0]],
  8: [[0, 1], [0, 2], [1, 2], [1, 0], [0, 0], [0, 1], [1, 1]],
};
const write = (text: string, [cx, cy]: XY, size: number, width: number): Piece[] =>
  [...text].map((c, i) => ({
    line: FIGURES[c]!.map(([x, y]): XY => [cx + (i - (text.length - 1) / 2) * size * 1.6 + (x - 0.5) * size, cy + (y - 1) * size]),
    width,
  }));
const ticks = Array.from({ length: 13 }, (_, i): Piece => ({
  line: [around(HUB, i % 2 ? 0.39 : 0.36, 180 - i * 15), around(HUB, 0.42, 180 - i * 15)],
  width: i % 2 ? 0.014 : 0.024,
  part: `tick${i}`,
}));

export const speedometer: Shape = {
  id: 'speedometer',
  label: 'Speedometer',
  family: 'travel',
  keywords: ['speedometer', 'speedometers', 'odometer', 'mileage', 'driving speed', 'top speed', 'cruise control'],
  except: ['your mileage may vary'],
  outline: [
    { arc: [...HUB, 0.46, 192, -12], width: 0.045 },
    ...ticks,
    ...write('0', [0.21, 0.42], 0.04, 0.016),
    ...write('40', [0.35, 0.64], 0.04, 0.016),
    ...write('80', [0.65, 0.64], 0.04, 0.016),
    ...write('120', [0.78, 0.42], 0.034, 0.016),
    { line: [HUB, around(HUB, 0.33, 91)], width: 0.035, weight: 1.6 },
    { fill: disc(...HUB, 0.04), weight: 1.5 },
    { line: rounded(0.33, 0.09, 0.67, 0.29, 0.03), width: 0.028 },
    ...write('55', [0.5, 0.19], 0.058, 0.024),
  ],
  // The marks light up along the dial, so that the needle stands for no real speed.
  motion: { kind: 'signal', parts: ticks.map((_, i) => `tick${i}`), seconds: 3.6, low: 0.4 },
};
