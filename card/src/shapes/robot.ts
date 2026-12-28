import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const robot: Shape = {
  id: 'robot',
  label: 'Robot',
  family: 'tools',
  keywords: ['ai', 'robot', 'robots'],
  weak: ['assistant'],
  outline: [
    { line: rounded(0.14, 0.08, 0.86, 0.68, 0.09), width: 0.045 },
    { fill: disc(0.35, 0.44, 0.07), weight: 1.1 },
    { fill: disc(0.65, 0.44, 0.07), weight: 1.1 },
    { line: [[0.36, 0.22], [0.64, 0.22]], width: 0.035 },
    { line: [[0.04, 0.28], [0.04, 0.48]], width: 0.05 },
    { line: [[0.96, 0.28], [0.96, 0.48]], width: 0.05 },
    { line: [[0.5, 0.68], [0.5, 0.82]], width: 0.035 },
    { fill: disc(0.5, 0.89, 0.065), weight: 1.3, part: 'antenna' },
  ],
  motion: [
    { kind: 'signal', parts: ['antenna'], seconds: 1.8, low: 0.1 },
    { kind: 'pulse', part: 'antenna', centre: [0.5, 0.89], seconds: 1.8, amount: 0.15 },
  ],
};
