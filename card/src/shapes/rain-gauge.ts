import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const drop = (x: number, y: number, part: string): Piece => ({
  line: [[x, y], [x - 0.032, y - 0.065], [x - 0.022, y - 0.095], [x, y - 0.105], [x + 0.022, y - 0.095], [x + 0.032, y - 0.065], [x, y]],
  width: 0.024,
  weight: 1.2,
  part,
});

/** A measuring tube with a wide mouth, half full. */
export const rainGauge: Shape = {
  id: 'rain-gauge',
  label: 'Rain gauge',
  family: 'weather',
  keywords: ['rain gauge', 'rain gauges', 'rainfall', 'inch of rain', 'millimeters of rain', 'rain total', 'rain totals', 'precipitation'],
  outline: [
    ...mirrored([[0.22, 0.77], [0.32, 0.6], [0.32, 0.08], [0.5, 0.08]], { width: 0.045 }),
    { line: [[0.18, 0.77], [0.82, 0.77]], width: 0.045 },
    ...[0.17, 0.26, 0.46, 0.55].map((y, i): Piece => ({ line: [[0.33, y], [i % 2 ? 0.45 : 0.4, y]], width: 0.024 })),
    // The water, and its surface.
    { line: Array.from({ length: 21 }, (_, i): XY => [0.34 + i * 0.016, 0.36 + 0.014 * Math.sin((i / 20) * Math.PI * 4)]), width: 0.034 },
    { line: [[0.53, 0.27], [0.62, 0.27]], width: 0.022 },
    { line: [[0.5, 0.18], [0.59, 0.18]], width: 0.022 },
    drop(0.31, 0.95, 'drop1'),
    drop(0.5, 0.98, 'drop2'),
    drop(0.69, 0.95, 'drop3'),
  ],
  motion: { kind: 'fall', parts: ['drop1', 'drop2', 'drop3'], seconds: 2.2, distance: 0.06 },
};
