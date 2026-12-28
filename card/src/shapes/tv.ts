import { rounded } from './draw';
import type { Shape } from './shape';

export const tv: Shape = {
  id: 'tv',
  label: 'Television',
  family: 'media',
  keywords: ['tv', 'television', 'movie', 'episode'],
  weak: ['show'],
  outline: [
    { line: rounded(0.02, 0.2, 0.98, 0.76, 0.05), width: 0.045 },
    { line: rounded(0.1, 0.27, 0.9, 0.69, 0.04), width: 0.018, weight: 0.7 },
    { line: [[0.3, 0.98], [0.5, 0.78], [0.7, 0.98]], width: 0.03 },
    { line: [[0.36, 0.18], [0.28, 0.05]], width: 0.04 },
    { line: [[0.64, 0.18], [0.72, 0.05]], width: 0.04 },
    { line: [[0.22, 0.05], [0.78, 0.05]], width: 0.03 },
  ],
  motion: { kind: 'pulse', seconds: 2.4, amount: 0.05 },
};
