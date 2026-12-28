import { rounded } from './draw';
import type { Shape } from './shape';

export const computer: Shape = {
  id: 'computer',
  label: 'Computer',
  family: 'tools',
  keywords: ['server', 'computer', 'cpu', 'disk', 'cpu usage', 'memory usage', 'disk usage'],
  weak: ['memory', 'pc', 'machine'],
  outline: [
    // An open laptop: the screen, the keyboard and its touchpad.
    { line: rounded(0.17, 0.36, 0.83, 0.86, 0.03), width: 0.035 },
    { line: [[0.16, 0.31], [0.84, 0.31], [0.98, 0.12], [0.02, 0.12], [0.16, 0.31]], width: 0.03 },
    { line: [[0.21, 0.265], [0.79, 0.265]], width: 0.012 },
    { line: [[0.175, 0.225], [0.825, 0.225]], width: 0.012 },
    { line: [[0.4, 0.165], [0.6, 0.165]], width: 0.025 },
    // Lines of text on the screen.
    { line: [[0.28, 0.72], [0.62, 0.72]], width: 0.035, weight: 1.3 },
    { line: [[0.28, 0.61], [0.72, 0.61]], width: 0.035, weight: 1.3 },
    { line: [[0.28, 0.5], [0.5, 0.5]], width: 0.035, weight: 1.3 },
  ],
  motion: { kind: 'pulse', seconds: 2.4, amount: 0.04 },
};
