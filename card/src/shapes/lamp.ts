import { disc, mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const lamp: Shape = {
  id: 'lamp',
  label: 'Table lamp',
  family: 'home',
  keywords: ['lamps', 'lamp', 'table lamp', 'table lamps', 'bedside lamp', 'bedside lamps', 'desk lamp', 'desk lamps', 'reading lamp', 'lampshade', 'lampshades', 'lamp shade'],
  outline: [
    // The shade.
    { line: [[0.34, 0.95], [0.66, 0.95], [0.85, 0.54], [0.15, 0.54], [0.34, 0.95]], width: 0.045 },
    { line: [[0.18, 0.6], [0.82, 0.6]], width: 0.022 },
    // The body, turned like a vase.
    ...mirrored([[0.46, 0.54], [0.46, 0.46], [0.4, 0.41], [0.365, 0.33], [0.38, 0.24], [0.44, 0.16], [0.45, 0.11]], { width: 0.04 }),
    { line: [[0.45, 0.46], [0.55, 0.46]], width: 0.025 },
    { line: rounded(0.3, 0.04, 0.7, 0.11, 0.03), width: 0.036 },
    // The pull chain.
    { line: [[0.68, 0.53], [0.68, 0.41]], width: 0.018, part: 'chain' },
    { fill: disc(0.68, 0.39, 0.024), weight: 1.5, part: 'chain' },
    ...mirrored([[0.17, 0.46], [0.09, 0.32]], { width: 0.028, part: 'light' }),
    ...mirrored([[0.27, 0.45], [0.23, 0.3]], { width: 0.028, part: 'light' }),
  ],
  motion: [
    { kind: 'signal', parts: ['light'], seconds: 3.2, low: 0.25 },
    { kind: 'bob', part: 'chain', seconds: 2.4, x: 0.012 },
  ],
};
