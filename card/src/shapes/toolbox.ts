import { rounded } from './draw';
import type { Shape } from './shape';

export const toolbox: Shape = {
  id: 'toolbox',
  label: 'Toolbox',
  family: 'tools',
  keywords: ['toolbox', 'tool box', 'toolkit', 'tool kit', 'tool chest', 'power tools', 'hand tools'],
  outline: [
    { line: [[0.04, 0.52], [0.04, 0.09], [0.96, 0.09], [0.96, 0.52]], width: 0.045 },
    { line: [[0.04, 0.52], [0.96, 0.52]], width: 0.035 },
    { line: rounded(0.2, 0.42, 0.32, 0.6, 0.02), width: 0.03 },
    { line: rounded(0.68, 0.42, 0.8, 0.6, 0.02), width: 0.03 },
    // The lid and its handle.
    { line: [[0.04, 0.52], [0.04, 0.62], [0.14, 0.74], [0.86, 0.74], [0.96, 0.62], [0.96, 0.52]], width: 0.045, part: 'lid' },
    { line: [[0.32, 0.74], [0.32, 0.87], [0.36, 0.91], [0.64, 0.91], [0.68, 0.87], [0.68, 0.74]], width: 0.05, part: 'lid' },
  ],
  motion: { kind: 'shift', part: 'lid', seconds: 3.4, y: 0.08 },
};
