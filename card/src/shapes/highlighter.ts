import type { Shape, XY } from './shape';

const LEAN = (52 * Math.PI) / 180;
/** A place on the pen: `up` from its tip, and `side` to the right of it. */
const at = (up: number, side: number): XY => [
  0.44 + up * Math.cos(LEAN) + side * Math.sin(LEAN),
  0.29 + up * Math.sin(LEAN) - side * Math.cos(LEAN),
];
const WIDE = 0.115;

/** A stubby pen with a slanted tip, on a line of text it has marked. */
export const highlighter: Shape = {
  id: 'highlighter',
  label: 'Highlighter',
  family: 'tools',
  keywords: ['highlighter', 'highlighters', 'highlighter pen', 'highlighted text', 'highlighted in yellow', 'fluorescent pen'],
  outline: [
    { line: [at(0.27, -WIDE), at(0.72, -WIDE), at(0.72, WIDE), at(0.27, WIDE), at(0.27, -WIDE)], width: 0.045, weight: 1.2, part: 'pen' },
    // The shoulders and the slanted tip.
    { line: [at(0.27, -WIDE), at(0.17, -0.06), at(0.17, 0.06), at(0.27, WIDE)], width: 0.036, part: 'pen' },
    { fill: [at(0.16, -0.05), at(0, -0.05), at(0.07, 0.05), at(0.16, 0.05)], weight: 1.6, part: 'pen' },
    { line: [at(0.17, -0.05), at(0, -0.05), at(0.07, 0.05), at(0.17, 0.05)], width: 0.026, part: 'pen' },
    // The label.
    { line: [at(0.36, -0.05), at(0.63, -0.05), at(0.63, 0.05), at(0.36, 0.05), at(0.36, -0.05)], width: 0.022, part: 'pen' },
    // The marked band, and the lines of text.
    { fill: [[0.04, 0.17], [0.52, 0.17], [0.52, 0.29], [0.04, 0.29]], weight: 1 },
    { line: [[0.04, 0.17], [0.52, 0.17], [0.52, 0.27]], width: 0.02 },
    { line: [[0.04, 0.17], [0.04, 0.29], [0.42, 0.29]], width: 0.02 },
    { line: [[0.58, 0.23], [0.94, 0.23]], width: 0.028 },
    { line: [[0.04, 0.07], [0.94, 0.07]], width: 0.028 },
    { line: [[0.04, 0.4], [0.36, 0.4]], width: 0.028 },
  ],
  motion: { kind: 'bob', part: 'pen', seconds: 1.8, x: 0.03 },
};
