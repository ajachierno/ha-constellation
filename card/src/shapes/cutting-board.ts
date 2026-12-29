import { rounded } from './draw';
import type { Shape } from './shape';

export const cuttingBoard: Shape = {
  id: 'cutting-board',
  label: 'Cutting board',
  family: 'home',
  keywords: ['cutting board', 'cutting boards', 'chopping board', 'chopping boards', 'chop the onions', 'chop the vegetables', 'chopped', 'diced', 'finely chopped', 'thinly sliced'],
  outline: [
    // The board and its handle, with a hole to hang it by.
    { line: [[0.76, 0.6], [0.76, 0.76], [0.73, 0.82], [0.67, 0.84], [0.11, 0.84], [0.05, 0.82], [0.02, 0.76], [0.02, 0.24], [0.05, 0.18], [0.11, 0.16], [0.67, 0.16], [0.73, 0.18], [0.76, 0.24], [0.76, 0.4]], width: 0.045 },
    { line: [[0.76, 0.6], [0.91, 0.6], [0.96, 0.57], [0.98, 0.5], [0.96, 0.43], [0.91, 0.4], [0.76, 0.4]], width: 0.045 },
    { line: rounded(0.83, 0.465, 0.92, 0.535, 0.034), width: 0.025 },
    // A carrot with its greens, part sliced.
    { line: [[0.41, 0.6], [0.25, 0.63], [0.2, 0.59], [0.18, 0.5], [0.2, 0.41], [0.25, 0.37], [0.41, 0.4], [0.41, 0.6]], width: 0.034, part: 'carrot' },
    { line: [[0.27, 0.63], [0.27, 0.55]], width: 0.02, part: 'carrot' },
    { line: [[0.34, 0.39], [0.34, 0.47]], width: 0.02, part: 'carrot' },
    { line: [[0.18, 0.5], [0.08, 0.61]], width: 0.026, part: 'carrot' },
    { line: [[0.18, 0.5], [0.07, 0.5]], width: 0.026, part: 'carrot' },
    { line: [[0.18, 0.5], [0.08, 0.39]], width: 0.026, part: 'carrot' },
    { arc: [0.52, 0.5, 0.036, 0, 360], ry: 0.09, width: 0.028 },
    { arc: [0.62, 0.5, 0.032, 0, 360], ry: 0.075, width: 0.028 },
  ],
  motion: { kind: 'shift', part: 'carrot', seconds: 2.4, x: 0.025 },
};
