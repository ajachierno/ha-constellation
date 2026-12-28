import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const VALVES = [0.36, 0.47, 0.58];
/** The upper edge of the tube as it opens into the bell. The lower edge is the same, turned over. */
const flare: readonly XY[] = [[0.12, 0.03], [0.62, 0.035], [0.74, 0.055], [0.83, 0.095], [0.9, 0.16], [0.94, 0.25]];
const TUBE = 0.56;

export const trumpet: Shape = {
  id: 'trumpet',
  label: 'Trumpet',
  family: 'media',
  keywords: ['trumpet', 'trumpets', 'trumpeter', 'trombone', 'brass band', 'marching band', 'fanfare', 'saxophone'],
  outline: [
    { line: flare.map(([x, y]): XY => [x, TUBE + y]), width: 0.036 },
    { line: flare.map(([x, y]): XY => [x, TUBE - y]), width: 0.036 },
    { arc: [0.94, TUBE, 0.035, 0, 360], ry: 0.25, width: 0.036 },
    // The mouthpiece.
    { line: [[0.12, TUBE + 0.03], [0.04, TUBE + 0.06], [0.04, TUBE - 0.06], [0.12, TUBE - 0.03]], width: 0.036 },
    // The loop of tube underneath.
    { line: rounded(0.2, 0.27, 0.74, TUBE - 0.03, 0.12), width: 0.036 },
    // The valves, and the buttons on top of them.
    ...VALVES.flatMap((x, i): Piece[] => [
      { line: [[x, 0.68], [x, 0.2]], width: 0.05 },
      { line: [[x, 0.68], [x, 0.78]], width: 0.022, part: `button${i + 1}` },
      { line: [[x - 0.03, 0.79], [x + 0.03, 0.79]], width: 0.036, part: `button${i + 1}` },
    ]),
  ],
  // The buttons go down, each in its own time.
  motion: VALVES.map((_, i) => ({ kind: 'shift', part: `button${i + 1}`, seconds: [1.1, 1.6, 0.8][i]!, y: -0.06 }) as const),
};
