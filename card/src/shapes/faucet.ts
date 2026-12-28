import type { Shape } from './shape';

export const faucet: Shape = {
  id: 'faucet',
  label: 'Faucet',
  family: 'home',
  keywords: ['faucet', 'faucets', 'sink', 'sinks', 'kitchen tap', 'tap water', 'tap is running', 'spigot'],
  // By itself it is as often a tap on the screen.
  weak: ['tap', 'taps'],
  except: ['heat sink'],
  outline: [
    // The neck, up, over and down.
    { line: [[0.28, 0.14], [0.28, 0.64]], width: 0.04 },
    { arc: [0.55, 0.64, 0.27, 180, 0], width: 0.04 },
    { line: [[0.82, 0.64], [0.82, 0.52], [0.68, 0.52], [0.68, 0.64]], width: 0.04 },
    { arc: [0.55, 0.64, 0.13, 0, 180], width: 0.04 },
    { line: [[0.42, 0.64], [0.42, 0.14]], width: 0.04 },
    // The base, and the handle at the side.
    { line: [[0.18, 0.1], [0.52, 0.1]], width: 0.06 },
    { line: [[0.28, 0.34], [0.17, 0.34], [0.09, 0.52]], width: 0.05 },
    // The drop.
    { line: [[0.75, 0.43], [0.71, 0.35], [0.685, 0.29], [0.69, 0.25], [0.715, 0.22], [0.75, 0.21], [0.785, 0.22], [0.81, 0.25], [0.815, 0.29], [0.79, 0.35], [0.75, 0.43]], width: 0.03, weight: 1.4, part: 'drop' },
  ],
  motion: { kind: 'fall', parts: ['drop'], seconds: 1.8, distance: 0.16 },
};
