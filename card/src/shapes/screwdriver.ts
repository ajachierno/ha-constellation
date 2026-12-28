import { rounded } from './draw';
import type { Shape, XY } from './shape';

const TURN = Math.SQRT1_2;
/** Drawn upright about the middle, then leaned over to the right. */
const lean = (points: readonly XY[]): XY[] => points.map(([x, y]): XY => [0.5 + (x + y) * TURN, 0.5 + (y - x) * TURN]);

export const screwdriver: Shape = {
  id: 'screwdriver',
  label: 'Screwdriver',
  family: 'tools',
  keywords: ['screwdriver', 'screwdrivers', 'phillips head', 'flathead', 'tighten the screws', 'loose screw'],
  weak: ['screw', 'screws'],
  outline: [
    { line: lean(rounded(-0.115, 0.1, 0.115, 0.56, 0.08)), width: 0.045 },
    { line: lean([[-0.035, 0.2], [-0.035, 0.46]]), width: 0.022 },
    { line: lean([[0.035, 0.2], [0.035, 0.46]]), width: 0.022 },
    { line: lean([[-0.07, 0.1], [-0.05, 0.02], [0.05, 0.02], [0.07, 0.1]]), width: 0.04 },
    { line: lean([[0, 0.02], [0, -0.42]]), width: 0.05, weight: 1.4 },
    // The flat tip.
    { line: lean([[-0.02, -0.42], [-0.06, -0.51], [-0.045, -0.61], [0.045, -0.61], [0.06, -0.51], [0.02, -0.42]]), width: 0.035 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 16 },
};
