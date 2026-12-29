import { disc } from './draw';
import type { Piece, Shape } from './shape';

export const pirateShip: Shape = {
  id: 'pirate-ship',
  label: 'Pirate ship',
  family: 'travel',
  keywords: ['pirate ship', 'pirate ships', 'galleon', 'galleons', 'jolly roger', 'high seas', 'walk the plank', 'tall ship', 'tall ships'],
  outline: [
    // The hull, high at the stern.
    { line: [[0.03, 0.42], [0.2, 0.34], [0.68, 0.34], [0.71, 0.46], [0.95, 0.48], [0.9, 0.24], [0.83, 0.13], [0.24, 0.13], [0.14, 0.24], [0.03, 0.42]], width: 0.044, weight: 1.1 },
    ...[0.32, 0.47, 0.62].map((x): Piece => ({ fill: disc(x, 0.24, 0.03), weight: 1.5 })),
    // The mast, its flag and the sail.
    { line: [[0.44, 0.34], [0.44, 0.42]], width: 0.036 },
    { line: [[0.44, 0.83], [0.44, 0.97]], width: 0.03 },
    { line: [[0.44, 0.97], [0.62, 0.93], [0.44, 0.88]], width: 0.028, part: 'flag' },
    { line: [[0.16, 0.83], [0.65, 0.83], [0.7, 0.64], [0.65, 0.45], [0.41, 0.48], [0.16, 0.45], [0.21, 0.64], [0.16, 0.83]], width: 0.042 },
    // Skull and crossbones on it.
    { arc: [0.45, 0.7, 0.072, -50, 230], width: 0.028 },
    { line: [[0.404, 0.645], [0.415, 0.605], [0.485, 0.605], [0.496, 0.645]], width: 0.024 },
    { fill: disc(0.423, 0.695, 0.018), weight: 2 },
    { fill: disc(0.477, 0.695, 0.018), weight: 2 },
    { line: [[0.33, 0.6], [0.57, 0.53]], width: 0.026 },
    { line: [[0.33, 0.53], [0.57, 0.6]], width: 0.026 },
    // The sea.
    { line: [[0.03, 0.05], [0.12, 0.08], [0.21, 0.04], [0.3, 0.08], [0.39, 0.04], [0.48, 0.08], [0.57, 0.04], [0.66, 0.08], [0.75, 0.04], [0.84, 0.08], [0.95, 0.05]], width: 0.03 },
  ],
  motion: [
    { kind: 'rock', seconds: 3.2, degrees: 7 },
    { kind: 'pulse', part: 'flag', centre: [0.44, 0.92], seconds: 1.2, amount: 0.14 },
  ],
};
