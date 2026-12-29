import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const CROWN: XY = [0.42, 0.74];
const SUN: XY = [0.8, 0.8];
const curve = (a: XY, b: XY, c: XY): XY[] =>
  Array.from({ length: 11 }, (_, i): XY => {
    const [t, u] = [i / 10, 1 - i / 10];
    const mix = (k: 0 | 1) => u * u * a[k] + 2 * u * t * b[k] + t * t * c[k];
    return [mix(0), mix(1)];
  });
const frond = (over: XY, tip: XY): Piece => ({ line: curve(CROWN, over, tip), width: 0.044, weight: 1.2 });
const water = (y: number, from: number, to: number): Piece => ({
  line: Array.from({ length: 41 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 40;
    return [x, y + 0.018 * Math.sin((x - from) * 38)];
  }),
  width: 0.03,
  part: 'water',
});

export const island: Shape = {
  id: 'island',
  label: 'Desert island',
  family: 'travel',
  keywords: ['island', 'desert island', 'tropical island', 'private island', 'islands', 'caribbean', 'bahamas', 'bermuda', 'maldives'],
  except: ['kitchen islands'],
  outline: [
    // The palm.
    { line: curve([0.44, 0.33], [0.5, 0.56], CROWN), width: 0.05 },
    frond([0.24, 0.92], [0.14, 0.66]),
    frond([0.32, 0.98], [0.22, 0.9]),
    frond([0.5, 0.98], [0.62, 0.86]),
    frond([0.6, 0.86], [0.66, 0.6]),
    frond([0.3, 0.74], [0.27, 0.53]),
    // The island, and the water round it.
    { arc: [0.48, 0.24, 0.34, 0, 180], ry: 0.12, width: 0.042 },
    water(0.22, 0.04, 0.96),
    water(0.13, 0.14, 0.86),
    water(0.05, 0.28, 0.72),
    { arc: [...SUN, 0.075, 0, 360], width: 0.034 },
    ...Array.from({ length: 8 }, (_, i): Piece => ({ line: [around(SUN, 0.115, i * 45), around(SUN, 0.155, i * 45)], width: 0.024 })),
  ],
  motion: { kind: 'bob', part: 'water', seconds: 3.4, x: 0.025 },
};
