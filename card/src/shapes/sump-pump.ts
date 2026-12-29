import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The water in the pit, from one x to another. */
const water = (from: number, to: number): Piece => ({
  line: Array.from({ length: 17 }, (_, i): XY => [from + (i / 16) * (to - from), 0.42 + 0.018 * Math.sin((i / 16) * Math.PI * 4)]),
  width: 0.03,
});

export const sumpPump: Shape = {
  id: 'sump-pump',
  label: 'Sump pump',
  family: 'home',
  keywords: ['sump pump', 'sump pumps', 'sump pit', 'the sump', 'basement pump', 'water in the basement', 'basement is flooding', 'basement flooded', 'wet basement', 'pumping water'],
  outline: [
    // The floor, and the pit in it.
    { line: [[0.02, 0.62], [0.16, 0.62], [0.16, 0.04], [0.74, 0.04], [0.74, 0.62], [0.98, 0.62]], width: 0.046 },
    water(0.19, 0.4),
    water(0.52, 0.71),
    // The pump on its feet.
    { line: rounded(0.33, 0.12, 0.59, 0.34, 0.04), width: 0.042 },
    { line: [[0.4, 0.17], [0.4, 0.28]], width: 0.026 },
    { line: [[0.46, 0.17], [0.46, 0.28]], width: 0.026 },
    { line: [[0.52, 0.17], [0.52, 0.28]], width: 0.026 },
    // The pipe up and out.
    { line: [[0.42, 0.34], [0.42, 0.95], [0.92, 0.95], [0.92, 0.84]], width: 0.034 },
    { line: [[0.5, 0.34], [0.5, 0.86], [0.83, 0.86], [0.83, 0.84]], width: 0.034 },
    { line: [[0.8, 0.83], [0.95, 0.83]], width: 0.034 },
    // The way the water goes.
    { line: [[0.23, 0.72], [0.29, 0.8], [0.35, 0.72]], width: 0.034, part: 'up1' },
    { line: [[0.23, 0.84], [0.29, 0.92], [0.35, 0.84]], width: 0.034, part: 'up2' },
    { line: [[0.875, 0.77], [0.875, 0.72]], width: 0.04, weight: 1.6, part: 'drip' },
  ],
  motion: [
    { kind: 'signal', parts: ['up1', 'up2'], seconds: 1.8, low: 0.15 },
    { kind: 'fall', parts: ['drip'], seconds: 1.8, distance: 0.07 },
  ],
};
