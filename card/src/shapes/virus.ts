import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
/** Spikes all round, each with a knob on its end. */
const spikes = Array.from({ length: 10 }, (_, i): Piece[] => [
  { line: [around(MIDDLE, 0.27, i * 36 + 18), around(MIDDLE, 0.4, i * 36 + 18)], width: 0.034 },
  { fill: disc(...around(MIDDLE, 0.425, i * 36 + 18), 0.045), weight: 1.1 },
]).flat();

export const virus: Shape = {
  id: 'virus',
  label: 'Virus',
  family: 'warning',
  keywords: ['viruses', 'virus', 'coronavirus', 'covid', 'flu season', 'the flu', 'influenza', 'norovirus', 'outbreak', 'outbreaks', 'epidemic', 'infection', 'infections', 'infectious', 'stomach bug'],
  outline: [
    { arc: [...MIDDLE, 0.27, 0, 360], width: 0.046 },
    ...spikes,
    { arc: [0.42, 0.58, 0.06, 0, 360], width: 0.026 },
    { arc: [0.6, 0.53, 0.045, 0, 360], width: 0.026 },
    { arc: [0.47, 0.39, 0.045, 0, 360], width: 0.026 },
  ],
  motion: [
    { kind: 'hands', pivot: MIDDLE, turns: { '': 14 } },
    { kind: 'pulse', seconds: 2.2, amount: 0.05 },
  ],
};
