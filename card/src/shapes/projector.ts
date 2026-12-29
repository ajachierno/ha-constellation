import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const projector: Shape = {
  id: 'projector',
  label: 'Projector',
  family: 'media',
  keywords: ['projector', 'projectors', 'projector screen', 'home theater', 'home theatre', 'home cinema'],
  outline: [
    { line: rounded(0.02, 0.3, 0.54, 0.64, 0.05), width: 0.045 },
    // The lens, and the light that comes out of it.
    { line: [[0.54, 0.56], [0.64, 0.6], [0.64, 0.34], [0.54, 0.38]], width: 0.038 },
    { line: [[0.71, 0.58], [0.97, 0.84]], width: 0.034, part: 'beam' },
    { line: [[0.73, 0.47], [0.98, 0.47]], width: 0.034, part: 'beam' },
    { line: [[0.71, 0.36], [0.97, 0.1]], width: 0.034, part: 'beam' },
    { line: [[0.12, 0.28], [0.12, 0.2]], width: 0.05 },
    { line: [[0.44, 0.28], [0.44, 0.2]], width: 0.05 },
    // The vents and a knob.
    { line: [[0.12, 0.54], [0.3, 0.54]], width: 0.024 },
    { line: [[0.12, 0.47], [0.3, 0.47]], width: 0.024 },
    { line: [[0.12, 0.4], [0.3, 0.4]], width: 0.024 },
    { fill: disc(0.42, 0.47, 0.04) },
  ],
  motion: { kind: 'signal', parts: ['beam'], seconds: 2, low: 0.2 },
};
