import type { Shape } from './shape';

export const log: Shape = {
  id: 'log',
  label: 'Log',
  family: 'home',
  keywords: ['fallen log', 'pile of logs', 'stack of logs', 'split logs', 'log pile', 'yule log', 'wooden log', 'cord of wood'],
  outline: [
    // The sawn end and its rings.
    { arc: [0.22, 0.4, 0.18, 0, 360], ry: 0.26, width: 0.042 },
    { arc: [0.22, 0.4, 0.11, 0, 360], ry: 0.165, width: 0.026 },
    { arc: [0.22, 0.4, 0.045, 0, 360], ry: 0.07, width: 0.026 },
    { line: [[0.22, 0.66], [0.52, 0.66]], width: 0.042 },
    { line: [[0.7, 0.66], [0.82, 0.66]], width: 0.042 },
    { line: [[0.22, 0.14], [0.82, 0.14]], width: 0.042 },
    { arc: [0.82, 0.4, 0.15, -90, 90], ry: 0.26, width: 0.042 },
    // The stub of a branch.
    { line: [[0.52, 0.66], [0.58, 0.85]], width: 0.036 },
    { line: [[0.7, 0.66], [0.75, 0.81]], width: 0.036 },
    { arc: [0.665, 0.83, 0.085, 0, 360], ry: 0.045, width: 0.03 },
    // Bark.
    { line: [[0.46, 0.53], [0.66, 0.53]], width: 0.024 },
    { line: [[0.75, 0.53], [0.87, 0.53]], width: 0.024 },
    { line: [[0.5, 0.4], [0.6, 0.4]], width: 0.024 },
    { line: [[0.69, 0.4], [0.88, 0.4]], width: 0.024 },
    { line: [[0.46, 0.27], [0.76, 0.27]], width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 6 },
};
