import { rounded } from './draw';
import type { Shape } from './shape';

export const fuelPump: Shape = {
  id: 'fuel-pump',
  label: 'Fuel pump',
  family: 'travel',
  keywords: ['gas station', 'gas stations', 'gas price', 'gas prices', 'fuel', 'gasoline', 'gas tank', 'diesel', 'fill up the tank'],
  outline: [
    { line: [[0.14, 0.07], [0.14, 0.88], [0.2, 0.94], [0.54, 0.94], [0.6, 0.88], [0.6, 0.07]], width: 0.045 },
    { line: [[0.05, 0.05], [0.69, 0.05]], width: 0.05 },
    { line: rounded(0.23, 0.62, 0.51, 0.84, 0.02), width: 0.03 },
    // The drop on its front.
    { line: [[0.37, 0.5], [0.3, 0.37]], width: 0.026 },
    { line: [[0.37, 0.5], [0.44, 0.37]], width: 0.026 },
    { arc: [0.37, 0.33, 0.08, 150, 390], width: 0.026 },
    // Out of the side, down, and up to the nozzle.
    { line: [[0.6, 0.46], [0.7, 0.46], [0.73, 0.43], [0.73, 0.24]], width: 0.036 },
    { arc: [0.81, 0.24, 0.08, 180, 360], width: 0.036 },
    { line: [[0.89, 0.24], [0.89, 0.68], [0.72, 0.86]], width: 0.036 },
    { line: [[0.89, 0.68], [0.79, 0.68], [0.79, 0.78]], width: 0.03 },
  ],
  motion: { kind: 'pulse', seconds: 2.8, amount: 0.05 },
};
