import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const SPOT: XY = [0.83, 0.8];
/** A mirror that the beam bounces off. */
const mirror = (x: number, side: number): Piece => ({ line: [[x, 0.03 + side], [x, 0.21 + side]], width: 0.05 });

export const laser: Shape = {
  id: 'laser',
  label: 'Laser',
  family: 'tools',
  keywords: ['laser', 'lasers', 'laser beam', 'laser beams', 'laser pointer', 'laser pointers', 'laser level', 'laser cutter', 'laser engraver', 'lidar'],
  except: ['laser printer', 'laser printers', 'laser focused', 'laser tag', 'laser hair removal', 'laser eye surgery'],
  outline: [
    // The box it comes out of.
    { line: rounded(0.04, 0.06, 0.38, 0.28, 0.03), width: 0.046 },
    { line: [[0.38, 0.12], [0.45, 0.12], [0.45, 0.22], [0.38, 0.22]], width: 0.036 },
    ...[0.13, 0.2, 0.27].map((x): Piece => ({ line: [[x, 0.13], [x, 0.21]], width: 0.022 })),
    // The beam, off one mirror and then another.
    { line: [[0.47, 0.17], [0.91, 0.17]], width: 0.026, weight: 1.6, part: 'beam1' },
    { line: [[0.91, 0.17], [0.13, 0.5]], width: 0.026, weight: 1.6, part: 'beam2' },
    { line: [[0.13, 0.5], [0.77, 0.77]], width: 0.026, weight: 1.6, part: 'beam3' },
    mirror(0.95, 0.05),
    mirror(0.09, 0.38),
    // Where it strikes.
    ...Array.from({ length: 8 }, (_, i): Piece => ({ line: [around(SPOT, 0.06, i * 45), around(SPOT, i % 2 ? 0.12 : 0.16, i * 45)], width: 0.028, part: 'beam3' })),
  ],
  motion: { kind: 'signal', parts: ['beam1', 'beam2', 'beam3'], seconds: 2, low: 0.3 },
};
