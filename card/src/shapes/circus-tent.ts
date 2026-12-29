import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const [PEAK, EAVES] = [0.8, 0.46];
/** A place on the roof, which sags: `across` from -1 to 1, and `down` from 0 at the peak to 1 at the eaves. */
const roof = (across: number, down: number): XY => [0.5 + across * 0.46 * down ** 1.35, PEAK - (PEAK - EAVES) * down];
const rib = (across: number): XY[] => Array.from({ length: 11 }, (_, i) => roof(across, i / 10));
const STEPS = [0, 1, 2, 3, 4];

export const circusTent: Shape = {
  id: 'circus-tent',
  label: 'Circus tent',
  family: 'good news',
  keywords: ['circus', 'circus tent', 'big top', 'clown', 'clowns', 'acrobat', 'acrobats', 'juggler', 'juggling', 'carnival'],
  outline: [
    ...[-1, 1].map((across): Piece => ({ line: rib(across), width: 0.044 })),
    ...[-0.6, -0.2, 0.2, 0.6].map((across): Piece => ({ line: rib(across), width: 0.024 })),
    { line: [roof(-1, 1), roof(1, 1)], width: 0.03 },
    // The scalloped edge.
    ...STEPS.map((i): Piece => ({ arc: [0.5 + (i - 2) * 0.184, EAVES, 0.092, 180, 360], ry: 0.075, width: 0.03 })),
    ...mirrored([[0.12, 0.38], [0.1, 0.05], [0.36, 0.05]], { width: 0.044 }),
    // The way in, with its curtains drawn back.
    ...mirrored([[0.5, 0.36], [0.47, 0.22], [0.36, 0.05]], { width: 0.034 }),
    { line: [[0.5, PEAK], [0.5, 0.97]], width: 0.026 },
    { line: [[0.5, 0.97], [0.66, 0.92], [0.5, 0.87]], width: 0.026, part: 'flag' },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 20 },
};
