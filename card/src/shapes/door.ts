import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const door: Shape = {
  id: 'door',
  label: 'Door',
  family: 'home',
  keywords: ['door is shut', 'door is ajar', 'door was left open', 'close the door', 'shut the door', 'door knob', 'door handle', 'doorway', 'doorstep'],
  outline: [
    { line: [[0.22, 0.05], [0.22, 0.96], [0.78, 0.96], [0.78, 0.05]], width: 0.055 },
    { line: [[0.12, 0.05], [0.88, 0.05]], width: 0.055 },
    // The panels.
    { line: rounded(0.32, 0.56, 0.46, 0.86, 0.02), width: 0.028 },
    { line: rounded(0.54, 0.56, 0.68, 0.86, 0.02), width: 0.028 },
    { line: rounded(0.32, 0.14, 0.46, 0.38, 0.02), width: 0.028 },
    { line: rounded(0.54, 0.14, 0.68, 0.38, 0.02), width: 0.028 },
    { fill: disc(0.68, 0.47, 0.038), weight: 2 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 38 },
};
