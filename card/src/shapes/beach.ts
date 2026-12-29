import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.84, 0.83];
const BALL: XY = [0.79, 0.225];
const TOP: XY = [0.31, 0.83];
const sea = (y: number, from: number): Piece => ({
  line: Array.from({ length: 21 }, (_, i): XY => [from + ((0.97 - from) * i) / 20, y + 0.016 * Math.sin((i / 20) * Math.PI * 4)]),
  width: 0.03,
  part: 'sea',
});

/** A parasol and a ball on the sand, with the sea behind. */
export const beach: Shape = {
  id: 'beach',
  label: 'Beach',
  family: 'travel',
  keywords: ['beach', 'beaches', 'sandy beach', 'beach day', 'beach trip', 'beach vacation', 'beach towel', 'beach towels', 'beach chair', 'beach chairs', 'beach weather', 'seaside'],
  outline: [
    // The parasol, leaning a little.
    { arc: [0.4, 0.5, 0.34, 15, 195], width: 0.045 },
    { line: [[0.072, 0.412], [0.728, 0.588]], width: 0.036 },
    { line: [TOP, [0.27, 0.66], [0.29, 0.47]], width: 0.028 },
    { line: [TOP, [0.45, 0.7], [0.51, 0.53]], width: 0.028 },
    { line: [[0.4, 0.5], [0.5, 0.13]], width: 0.042 },
    // Sand.
    { arc: [0.5, 0.04, 0.47, 0, 180], ry: 0.09, width: 0.044 },
    // The ball.
    { arc: [...BALL, 0.1, 0, 360], width: 0.034 },
    { arc: [...BALL, 0.04, 90, -90], ry: 0.1, width: 0.024 },
    { arc: [...BALL, 0.04, 90, 270], ry: 0.1, width: 0.024 },
    sea(0.49, 0.62),
    sea(0.41, 0.56),
    { arc: [...SUN, 0.07, 0, 360], width: 0.032 },
    ...Array.from({ length: 8 }, (_, i): Piece => ({ line: [around(SUN, 0.105, i * 45), around(SUN, 0.14, i * 45)], width: 0.022 })),
  ],
  motion: { kind: 'bob', part: 'sea', seconds: 3, x: 0.02 },
};
