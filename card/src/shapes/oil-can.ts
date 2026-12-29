import type { Shape } from './shape';

export const oilCan: Shape = {
  id: 'oil-can',
  label: 'Oil can',
  family: 'tools',
  keywords: ['oil can', 'oil cans', 'oil change', 'oil changes', 'motor oil', 'engine oil', 'change the oil', 'oil level', 'oil filter', 'lubricant', 'lubricate'],
  outline: [
    // The can and the cap on it.
    { line: [[0.16, 0.18], [0.66, 0.18], [0.66, 0.4], [0.5, 0.54], [0.32, 0.54], [0.16, 0.4], [0.16, 0.18]], width: 0.045 },
    { line: [[0.16, 0.4], [0.66, 0.4]], width: 0.022 },
    { line: [[0.35, 0.55], [0.35, 0.65], [0.47, 0.65], [0.47, 0.55]], width: 0.035 },
    { line: [[0.29, 0.66], [0.53, 0.66]], width: 0.04 },
    // The long spout.
    { line: [[0.66, 0.32], [0.93, 0.75], [0.87, 0.81]], width: 0.03 },
    { line: [[0.58, 0.47], [0.87, 0.81]], width: 0.03 },
    { line: [[0.16, 0.44], [0.05, 0.47], [0.04, 0.3], [0.16, 0.25]], width: 0.04 },
    // The drop.
    { line: [[0.93, 0.64], [0.895, 0.57], [0.91, 0.53], [0.93, 0.52], [0.95, 0.53], [0.965, 0.57], [0.93, 0.64]], width: 0.025, weight: 1.6, part: 'drop' },
  ],
  motion: { kind: 'fall', parts: ['drop'], seconds: 2.2, distance: 0.09 },
};
