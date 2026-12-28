import { rounded } from './draw';
import type { Shape } from './shape';

export const waterHeater: Shape = {
  id: 'water-heater',
  label: 'Water heater',
  family: 'home',
  keywords: ['water heater', 'water heaters', 'hot water', 'hot water tank', 'boiler', 'tankless heater'],
  outline: [
    { line: rounded(0.25, 0.09, 0.75, 0.86, 0.1), width: 0.045 },
    { line: [[0.25, 0.72], [0.75, 0.72]], width: 0.025 },
    // Cold in, hot out.
    { line: [[0.39, 0.86], [0.39, 0.97], [0.2, 0.97]], width: 0.045 },
    { line: [[0.61, 0.86], [0.61, 0.97], [0.8, 0.97]], width: 0.045 },
    { line: [[0.35, 0.09], [0.35, 0.03]], width: 0.045 },
    { line: [[0.65, 0.09], [0.65, 0.03]], width: 0.045 },
    // The burner's flame.
    {
      line: [[0.5, 0.58], [0.6, 0.45], [0.645, 0.35], [0.62, 0.25], [0.56, 0.195], [0.5, 0.18], [0.44, 0.195], [0.38, 0.25], [0.355, 0.35], [0.4, 0.44], [0.44, 0.4], [0.47, 0.48], [0.5, 0.58]],
      width: 0.035,
      weight: 1.3,
      part: 'flame',
    },
    { line: [[0.5, 0.36], [0.55, 0.28], [0.5, 0.235], [0.45, 0.28], [0.5, 0.36]], width: 0.022, part: 'flame' },
  ],
  motion: { kind: 'pulse', part: 'flame', centre: [0.5, 0.2], seconds: 1.4, amount: 0.12 },
};
