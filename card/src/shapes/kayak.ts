import type { Piece, Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.022 * Math.sin(x * 26)];
  });

/** One blade of the paddle, at the end of a shaft that slopes down to the right. */
const blade = (x: number, y: number, way: 1 | -1): Piece => {
  const at = (along: number, out: number): XY => [x + way * (along * 0.86 + out * 0.5), y - way * (along * 0.5 - out * 0.86)];
  return { line: [at(0, 0), at(0.04, 0.05), at(0.16, 0.05), at(0.2, 0), at(0.16, -0.05), at(0.04, -0.05), at(0, 0)], width: 0.032, weight: 1.3, part: 'boat' };
};

/** Slim and closed, with somebody in it holding a paddle that has a blade at each end. */
export const kayak: Shape = {
  id: 'kayak',
  label: 'Kayak',
  family: 'travel',
  keywords: ['kayak', 'kayaks', 'kayaking', 'kayaker', 'kayakers', 'kayak trip', 'kayak rental', 'whitewater rafting'],
  outline: [
    { line: [[0.02, 0.36], [0.2, 0.31], [0.36, 0.32], [0.62, 0.32], [0.8, 0.31], [0.98, 0.36], [0.84, 0.23], [0.66, 0.17], [0.34, 0.17], [0.16, 0.23], [0.02, 0.36]], width: 0.042, part: 'boat' },
    { arc: [0.48, 0.84, 0.085, 0, 360], width: 0.036, part: 'boat' },
    { line: [[0.38, 0.33], [0.37, 0.6], [0.42, 0.69], [0.54, 0.69], [0.59, 0.6], [0.58, 0.33]], width: 0.036, part: 'boat' },
    { line: [[0.21, 0.673], [0.79, 0.335]], width: 0.03, weight: 1.4, part: 'boat' },
    blade(0.21, 0.673, -1),
    blade(0.79, 0.335, 1),
    { line: wave(0.07, 0.02, 0.98), width: 0.032, part: 'sea' },
  ],
  motion: [
    { kind: 'bob', seconds: 2.6, y: 0.02, part: 'boat' },
    { kind: 'bob', seconds: 3.2, x: 0.02, part: 'sea' },
  ],
};
