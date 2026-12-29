import { around, disc } from './draw';
import type { Piece, Shape } from './shape';

export const necklace: Shape = {
  id: 'necklace',
  label: 'Necklace',
  family: 'home',
  keywords: ['necklace', 'necklaces', 'pendant', 'locket', 'string of pearls', 'pearl necklace', 'gold chain'],
  except: ['pendant lamp', 'pendant lamps'],
  outline: [
    // The chain, and pearls that grow towards the middle.
    { arc: [0.5, 0.86, 0.4, 172, 368], ry: 0.52, width: 0.026 },
    ...[196, 212, 228, 244, 296, 312, 328, 344].map((turn): Piece => {
    const [x, y] = around([0, 0], 1, turn);
    return { fill: disc(0.5 + 0.4 * x, 0.86 + 0.52 * y, 0.042 - 0.018 * Math.abs(x)), weight: 1.2 };
    }),
    // The pendant, a cut stone.
    { arc: [0.5, 0.325, 0.025, 0, 360], width: 0.022 },
    { line: [[0.4, 0.29], [0.6, 0.29], [0.68, 0.2], [0.5, 0.03], [0.32, 0.2], [0.4, 0.29]], width: 0.036, part: 'stone' },
    { line: [[0.32, 0.2], [0.68, 0.2]], width: 0.022, part: 'stone' },
    { line: [[0.43, 0.2], [0.5, 0.05], [0.57, 0.2]], width: 0.02, part: 'stone' },
  ],
  motion: [
    { kind: 'sway', seconds: 4.5, degrees: 26 },
    { kind: 'flash', seconds: 2.4, low: 0.6 },
  ],
};
