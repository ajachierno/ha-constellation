import type { Shape, XY } from './shape';

/** The bracing of the tower, from side to side on the way up. */
const lattice = Array.from({ length: 8 }, (_, i): XY => [i % 2 ? 0.39 : 0.27, 0.07 + i * 0.09]);

/** A tower crane with a load on its hook. */
export const crane: Shape = {
  id: 'crane',
  label: 'Tower crane',
  family: 'tools',
  keywords: ['tower crane', 'construction crane', 'construction', 'construction site', 'construction sites', 'under construction', 'construction work', 'building site', 'infrastructure'],
  weak: ['crane', 'cranes'],
  outline: [
    { line: [[0.27, 0.05], [0.27, 0.72]], width: 0.036 },
    { line: [[0.39, 0.05], [0.39, 0.72]], width: 0.036 },
    { line: lattice, width: 0.02 },
    { line: [[0.15, 0.05], [0.51, 0.05]], width: 0.05 },
    // The arm, with the ties that hold it up.
    { line: [[0.04, 0.75], [0.97, 0.75]], width: 0.05 },
    { line: [[0.04, 0.75], [0.33, 0.95], [0.97, 0.75]], width: 0.024 },
    { line: [[0.33, 0.95], [0.33, 0.75]], width: 0.034 },
    // The counterweight.
    { fill: [[0.05, 0.73], [0.16, 0.73], [0.16, 0.6], [0.05, 0.6]] },
    { line: [[0.74, 0.74], [0.74, 0.5]], width: 0.022, weight: 1.4, part: 'load' },
    { line: [[0.62, 0.38], [0.74, 0.5], [0.86, 0.38]], width: 0.022, weight: 1.4, part: 'load' },
    { line: [[0.62, 0.38], [0.86, 0.38], [0.86, 0.2], [0.62, 0.2], [0.62, 0.38]], width: 0.036, part: 'load' },
  ],
  motion: { kind: 'bob', part: 'load', seconds: 4, x: 0.08 },
};
