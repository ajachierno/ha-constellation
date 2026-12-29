import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.72, 0.76];
const curve = (a: XY, b: XY, c: XY): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const [t, u] = [i / 12, 1 - i / 12];
    const mix = (k: 0 | 1) => u * u * a[k] + 2 * u * t * b[k] + t * t * c[k];
    return [mix(0), mix(1)];
  });
const sand = (a: XY, b: XY, c: XY, width = 0.044): Piece => ({ line: curve(a, b, c), width });

/** Sand dunes under the sun. */
export const desert: Shape = {
  id: 'desert',
  label: 'Desert',
  family: 'travel',
  keywords: ['deserts', 'desert heat', 'desert climate', 'sahara', 'sahara desert', 'mojave', 'sonoran desert', 'gobi desert', 'sand dune', 'sand dunes', 'dunes', 'sandstorm'],
  outline: [
    { arc: [...SUN, 0.1, 0, 360], width: 0.042 },
    ...Array.from({ length: 8 }, (_, i): Piece => ({
      line: [around(SUN, 0.15, i * 45), around(SUN, 0.215, i * 45)],
      width: 0.032,
      part: 'rays',
    })),
    // The dune behind, with its ridge.
    sand([0.03, 0.34], [0.24, 0.4], [0.34, 0.65]),
    sand([0.34, 0.65], [0.44, 0.45], [0.56, 0.38]),
    sand([0.34, 0.65], [0.27, 0.46], [0.37, 0.38], 0.03),
    sand([0.37, 0.38], [0.43, 0.32], [0.38, 0.24], 0.03),
    // The one in front.
    sand([0.03, 0.12], [0.42, 0.16], [0.62, 0.46]),
    sand([0.62, 0.46], [0.74, 0.24], [0.97, 0.18]),
    sand([0.62, 0.46], [0.54, 0.28], [0.66, 0.2], 0.03),
    sand([0.66, 0.2], [0.74, 0.13], [0.68, 0.05], 0.03),
    { line: [[0.14, 0.05], [0.5, 0.05]], width: 0.028 },
  ],
  motion: { kind: 'pulse', part: 'rays', centre: SUN, seconds: 2.6, amount: 0.07 },
};
