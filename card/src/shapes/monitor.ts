import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const monitor: Shape = {
  id: 'monitor',
  label: 'Desktop monitor',
  family: 'tools',
  keywords: ['computer monitor', 'computer monitors', 'desktop monitor', 'second monitor', 'external monitor', 'computer screen', 'desktop computer'],
  outline: [
    { line: rounded(0.03, 0.3, 0.97, 0.95, 0.04), width: 0.045 },
    // The chin below the screen, with its button.
    { line: [[0.03, 0.42], [0.97, 0.42]], width: 0.03 },
    { fill: disc(0.5, 0.36, 0.018), weight: 2 },
    // A window open on the screen.
    { line: [[0.2, 0.53], [0.2, 0.84], [0.62, 0.84], [0.62, 0.53], [0.2, 0.53]], width: 0.024 },
    { line: [[0.2, 0.765], [0.62, 0.765]], width: 0.02 },
    // The stand.
    { line: [[0.42, 0.28], [0.39, 0.09]], width: 0.036 },
    { line: [[0.58, 0.28], [0.61, 0.09]], width: 0.036 },
    { line: [[0.24, 0.06], [0.76, 0.06]], width: 0.05 },
  ],
  motion: { kind: 'sway', seconds: 4.6, degrees: 18 },
};
