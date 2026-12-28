import { rounded } from './draw';
import type { Shape } from './shape';

export const microscope: Shape = {
  id: 'microscope',
  label: 'Microscope',
  family: 'data',
  keywords: ['microscope', 'microscopes', 'bacteria', 'germs', 'virus', 'viruses', 'biology', 'lab results', 'lab test'],
  outline: [
    { line: [[0.16, 0.05], [0.86, 0.05]], width: 0.05 },
    // The arm, from the tube round to the foot.
    { arc: [0.46, 0.4, 0.32, 82, -68], width: 0.05 },
    { line: [[0.58, 0.1], [0.58, 0.05]], width: 0.05 },
    // The stage.
    { line: [[0.18, 0.24], [0.54, 0.24]], width: 0.042 },
    { line: rounded(0.27, 0.46, 0.47, 0.84, 0.03), width: 0.042, part: 'tube' },
    { line: [[0.31, 0.93], [0.43, 0.93]], width: 0.05, part: 'tube' },
    { line: [[0.37, 0.84], [0.37, 0.93]], width: 0.05, part: 'tube' },
    { line: [[0.32, 0.46], [0.34, 0.35], [0.4, 0.35], [0.42, 0.46]], width: 0.034, part: 'tube' },
  ],
  // Focusing.
  motion: { kind: 'shift', part: 'tube', seconds: 3.4, y: -0.05 },
};
