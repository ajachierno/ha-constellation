import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A pointed blade from `a` to `b` and back, `half` its length wide to each side. */
const blade = ([ax, ay]: XY, [bx, by]: XY, half: number): XY[] =>
  Array.from({ length: 21 }, (_, i): XY => {
    const t = i <= 10 ? i / 10 : 2 - i / 10;
    const off = half * Math.sin(Math.PI * t) * (i <= 10 ? 1 : -1);
    return [ax + (bx - ax) * t - (by - ay) * off, ay + (by - ay) * t + (bx - ax) * off];
  });

const HEAD: XY = [0.5, 0.64];
const petals = Array.from({ length: 15 }, (_, i): Piece => ({
  line: blade(around(HEAD, 0.18, 90 + i * 24), around(HEAD, 0.345, 90 + i * 24), 0.24),
  width: 0.026,
}));
/** Seeds, set the way a real head sets them. */
const seeds = Array.from({ length: 19 }, (_, i): Piece => ({
  fill: disc(...around(HEAD, 0.031 * Math.sqrt(i), i * 137.5), 0.014),
}));

export const sunflower: Shape = {
  id: 'sunflower',
  label: 'Sunflower',
  family: 'home',
  keywords: ['sunflower', 'sunflowers', 'sunflower seeds', 'sunflower field', 'sunflower fields'],
  except: ['sunflower oil'],
  outline: [
    ...petals,
    { arc: [...HEAD, 0.17, 0, 360], width: 0.036 },
    ...seeds,
    { line: [[0.5, 0.29], [0.5, 0.02]], width: 0.046 },
    { line: blade([0.5, 0.08], [0.8, 0.25], 0.27), width: 0.032 },
    { line: blade([0.5, 0.08], [0.2, 0.25], 0.27), width: 0.032 },
  ],
  motion: { kind: 'rock', seconds: 4.4, degrees: 6 },
};
