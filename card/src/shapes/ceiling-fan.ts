import { mirrored, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** One blade, seen at a slant from the floor. */
const blade = (turn: number): Piece => ({
  line: ([[0.15, -13], [0.51, -9], [0.54, 0], [0.51, 9], [0.15, 13], [0.15, -13]] as const).map(([out, off]): XY => {
    const angle = ((turn + off) * Math.PI) / 180;
    return [0.5 + out * Math.cos(angle), 0.6 + out * 0.5 * Math.sin(angle)];
  }),
  width: 0.034,
});

export const ceilingFan: Shape = {
  id: 'ceiling-fan',
  label: 'Ceiling fan with light',
  family: 'home',
  keywords: ['ceiling fan light', 'ceiling fan lights', 'fan light', 'fan lights', 'bedroom ceiling fan', 'living room ceiling fan', 'fan blades', 'fan direction'],
  // Hung from the ceiling, with a lamp under it.
  outline: [
    { line: [[0.38, 0.96], [0.62, 0.96], [0.57, 0.89], [0.43, 0.89], [0.38, 0.96]], width: 0.034 },
    { line: [[0.5, 0.89], [0.5, 0.68]], width: 0.04 },
    { line: rounded(0.39, 0.53, 0.61, 0.68, 0.04), width: 0.04 },
    ...[32, 148, 212, 328].map(blade),
    // The glass bowl and its light.
    { arc: [0.5, 0.49, 0.15, 180, 360], ry: 0.17, width: 0.04 },
    { line: [[0.35, 0.49], [0.65, 0.49]], width: 0.034 },
    { line: [[0.5, 0.25], [0.5, 0.1]], width: 0.03, part: 'light' },
    ...mirrored([[0.38, 0.27], [0.3, 0.13]], { width: 0.03, part: 'light' }),
    ...mirrored([[0.29, 0.32], [0.17, 0.22]], { width: 0.03, part: 'light' }),
  ],
  motion: [
    { kind: 'sway', seconds: 4.4, degrees: 45 },
    { kind: 'signal', parts: ['light'], seconds: 3, low: 0.3 },
  ],
};
