import type { Piece, Shape, XY } from './shape';

const HALF = 0.46;
const DIP = 0.11;
/** A place on the front of the round wall: across the square, on the ring whose sides are at `level`. */
const on = (x: number, level: number): XY => [x, level - DIP * Math.sqrt(Math.max(0, 1 - ((x - 0.5) / HALF) ** 2))];
const ring = (from: number, to: number, level: number): XY[] =>
  Array.from({ length: 21 }, (_, i) => on(from + ((to - from) * i) / 20, level));
/** An arched opening, standing on the ring at `level`. */
const arch = (x: number, level: number): Piece => {
  const [, y] = on(x, level);
  const half = 0.036 - Math.abs(x - 0.5) * 0.025;
  return { line: [[x - half, y], [x - half, y + 0.09], [x, y + 0.125], [x + half, y + 0.09], [x + half, y]], width: 0.022 };
};

export const colosseum: Shape = {
  id: 'colosseum',
  label: 'Colosseum',
  family: 'travel',
  keywords: ['colosseum', 'coliseum', 'roman empire', 'ancient rome', 'gladiator', 'gladiators', 'rome', 'romans'],
  outline: [
    // The outer wall, whole on the left and broken down on the right.
    { line: [[0.04, 0.82], ...ring(0.04, 0.96, 0.22), [0.96, 0.52]], width: 0.042 },
    { line: [...ring(0.04, 0.6, 0.82), [0.63, 0.62], [0.7, 0.58], [0.72, 0.44], ...ring(0.74, 0.96, 0.52)], width: 0.038 },
    { line: ring(0.04, 0.96, 0.49), width: 0.026 },
    // The far side of the rim.
    { arc: [0.5, 0.82, HALF, 180, 65], ry: 0.1, width: 0.032 },
    { line: [[0.694, 0.91], [0.74, 0.8], [0.82, 0.76], [0.86, 0.62], [0.96, 0.52]], width: 0.032 },
    ...[0.12, 0.245, 0.37, 0.5, 0.63, 0.755, 0.88].map((x) => arch(x, 0.27)),
    ...[0.12, 0.245, 0.37, 0.5].map((x) => arch(x, 0.57)),
  ],
  motion: { kind: 'sway', seconds: 6.5, degrees: 22 },
};
