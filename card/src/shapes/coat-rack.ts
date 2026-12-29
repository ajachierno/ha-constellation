import { disc } from './draw';
import type { Shape } from './shape';

export const coatRack: Shape = {
  id: 'coat-rack',
  label: 'Coat rack',
  family: 'home',
  keywords: ['coat rack', 'coat racks', 'coat stand', 'coat hook', 'coat hooks', 'coat tree', 'hat stand', 'hang up your coat', 'hang your coat'],
  outline: [
    // The pole, its knob and its feet.
    { line: [[0.48, 0.92], [0.48, 0.14]], width: 0.05 },
    { fill: disc(0.48, 0.95, 0.035), weight: 1.3 },
    { line: [[0.48, 0.2], [0.36, 0.13], [0.27, 0.03]], width: 0.042 },
    { line: [[0.48, 0.2], [0.6, 0.13], [0.69, 0.03]], width: 0.042 },
    // The hooks.
    { line: [[0.48, 0.74], [0.34, 0.76], [0.24, 0.82], [0.22, 0.9]], width: 0.036 },
    { line: [[0.48, 0.74], [0.64, 0.77], [0.74, 0.83], [0.77, 0.91]], width: 0.036 },
    { line: [[0.48, 0.58], [0.36, 0.58], [0.29, 0.62], [0.28, 0.67]], width: 0.032 },
    // A coat on the right.
    {
      line: [
        [0.73, 0.82], [0.64, 0.76], [0.57, 0.47], [0.64, 0.44], [0.68, 0.6], [0.65, 0.22],
        [0.89, 0.22], [0.86, 0.6], [0.9, 0.44], [0.97, 0.47], [0.9, 0.76], [0.81, 0.82], [0.73, 0.82],
      ],
      width: 0.034,
      part: 'coat',
    },
    { line: [[0.73, 0.82], [0.77, 0.68], [0.81, 0.82]], width: 0.022, part: 'coat' },
    { line: [[0.77, 0.68], [0.77, 0.22]], width: 0.022, part: 'coat' },
    // A hat on the left.
    { line: [[0.04, 0.84], [0.4, 0.84]], width: 0.036, part: 'hat' },
    { line: [[0.12, 0.84], [0.13, 0.95], [0.18, 0.98], [0.26, 0.98], [0.31, 0.95], [0.32, 0.84]], width: 0.034, part: 'hat' },
  ],
  motion: { kind: 'bob', part: 'coat', seconds: 3.4, x: 0.01 },
};
