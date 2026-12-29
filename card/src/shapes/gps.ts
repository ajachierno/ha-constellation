import { rounded } from './draw';
import type { Shape } from './shape';

export const gps: Shape = {
  id: 'gps',
  label: 'Navigation screen',
  family: 'travel',
  keywords: ['gps', 'sat nav', 'satnav', 'navigation system', 'turn by turn', 'turn by turn directions', 'keep left', 'keep right', 'make a u turn', 'rerouting'],
  outline: [
    { line: rounded(0.03, 0.24, 0.97, 0.92, 0.07), width: 0.05 },
    { line: rounded(0.1, 0.31, 0.9, 0.85, 0.03), width: 0.018 },
    // The turn to take.
    { line: [[0.36, 0.46], [0.36, 0.62], [0.42, 0.69], [0.66, 0.69]], width: 0.06, weight: 1.6, part: 'arrow' },
    { line: [[0.57, 0.8], [0.69, 0.69], [0.57, 0.58]], width: 0.055, weight: 1.6, part: 'arrow' },
    // How far to go.
    { line: [[0.1, 0.4], [0.9, 0.4]], width: 0.018 },
    { line: [[0.17, 0.355], [0.4, 0.355]], width: 0.022 },
    { line: [[0.68, 0.355], [0.83, 0.355]], width: 0.022 },
    // The mount, and the dashboard it stands on.
    { line: [[0.5, 0.23], [0.5, 0.13]], width: 0.07 },
    { line: [[0.02, 0.03], [0.14, 0.09], [0.32, 0.12], [0.68, 0.12], [0.86, 0.09], [0.98, 0.03]], width: 0.04 },
  ],
  motion: { kind: 'shift', part: 'arrow', seconds: 2.4, x: 0.06 },
};
