import type { Shape, XY } from './shape';

const lettuce = Array.from({ length: 41 }, (_, i): XY => [0.05 + i * 0.0225, 0.44 + 0.03 * Math.cos((i / 40) * Math.PI * 12)]);

export const sandwich: Shape = {
  id: 'sandwich',
  label: 'Sandwich',
  family: 'home',
  keywords: ['sandwiches', 'sandwich', 'ham sandwich', 'club sandwich', 'grilled cheese', 'sandwich shop', 'make a sandwich', 'cheese sandwich', 'peanut butter and jelly', 'blt', 'deli', 'panini'],
  outline: [
    // Half a sandwich, cut corner to corner: the top slice, then the cut side.
    { line: [[0.05, 0.64], [0.46, 0.92], [0.5, 0.935], [0.54, 0.92], [0.95, 0.64]], width: 0.045 },
    { line: [[0.05, 0.64], [0.95, 0.64], [0.95, 0.53], [0.05, 0.53], [0.05, 0.64]], width: 0.042 },
    { line: lettuce, width: 0.032 },
    { line: [[0.07, 0.35], [0.93, 0.35]], width: 0.04 },
    // A slice of cheese that hangs over the edge.
    { line: [[0.3, 0.35], [0.44, 0.24], [0.58, 0.35]], width: 0.028 },
    { line: [[0.05, 0.22], [0.95, 0.22], [0.95, 0.1], [0.05, 0.1], [0.05, 0.22]], width: 0.042 },
  ],
  motion: { kind: 'sway', seconds: 3.4, degrees: 24 },
};
