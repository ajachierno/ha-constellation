import type { Shape } from './shape';

export const iceCube: Shape = {
  id: 'ice-cube',
  label: 'Ice cube',
  family: 'home',
  keywords: ['ice cubes', 'ice cube', 'ice tray', 'ice trays', 'ice cube tray', 'crushed ice', 'bag of ice', 'ice bucket', 'glass of ice', 'ice dispenser', 'cubes of ice'],
  outline: [
    // The cube, its corners worn round.
    { line: [[0.5, 0.97], [0.45, 0.955], [0.16, 0.82], [0.13, 0.77], [0.13, 0.37], [0.16, 0.32], [0.45, 0.17], [0.5, 0.155], [0.55, 0.17], [0.84, 0.32], [0.87, 0.37], [0.87, 0.77], [0.84, 0.82], [0.55, 0.955], [0.5, 0.97]], width: 0.046, weight: 1.1 },
    { line: [[0.15, 0.79], [0.45, 0.645], [0.5, 0.635], [0.55, 0.645], [0.85, 0.79]], width: 0.036 },
    { line: [[0.5, 0.635], [0.5, 0.17]], width: 0.036 },
    // Light on its faces.
    { line: [[0.22, 0.64], [0.22, 0.5]], width: 0.026 },
    { line: [[0.3, 0.6], [0.3, 0.4]], width: 0.026 },
    { line: [[0.62, 0.36], [0.76, 0.56]], width: 0.026 },
    { line: [[0.4, 0.8], [0.52, 0.86]], width: 0.026 },
    // The puddle it is leaving.
    { line: [[0.13, 0.22], [0.05, 0.17], [0.04, 0.1], [0.14, 0.05], [0.4, 0.03], [0.68, 0.035], [0.88, 0.06], [0.96, 0.12], [0.93, 0.18], [0.86, 0.22]], width: 0.03 },
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 18 },
};
