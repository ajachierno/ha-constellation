import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

const slots = [0.3, 0.4, 0.5, 0.6, 0.7].map((x): Piece => ({ line: [[x, 0.15], [x, 0.26]], width: 0.034 }));

export const carbonMonoxide: Shape = {
  id: 'carbon-monoxide',
  label: 'Carbon monoxide detector',
  family: 'warning',
  keywords: ['carbon monoxide', 'carbon monoxide detector', 'carbon monoxide detectors', 'carbon monoxide alarms', 'carbon monoxide sensor', 'carbon monoxide level', 'carbon monoxide levels', 'co detector', 'co detectors', 'co alarm', 'gas detector'],
  outline: [
    { line: rounded(0.05, 0.05, 0.95, 0.95, 0.16), width: 0.048 },
    // C and O.
    { arc: [0.32, 0.53, 0.145, 48, 312], width: 0.055, weight: 1.5, part: 'letters' },
    { arc: [0.67, 0.53, 0.145, 0, 360], width: 0.055, weight: 1.5, part: 'letters' },
    // The light, and the slots the sound comes out of.
    { fill: disc(0.5, 0.82, 0.04), weight: 2.4, part: 'light' },
    ...slots,
  ],
  motion: { kind: 'signal', parts: ['light', 'letters'], seconds: 1.8, low: 0.35 },
};
