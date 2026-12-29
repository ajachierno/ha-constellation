import { rounded } from './draw';
import type { Shape } from './shape';

export const seatBelt: Shape = {
  id: 'seat-belt',
  label: 'Seat belt',
  family: 'travel',
  keywords: ['seat belt', 'seat belts', 'seatbelt', 'seatbelts', 'buckle up', 'buckled up', 'buckled in', 'strapped in'],
  outline: [
    { arc: [0.5, 0.82, 0.14, 0, 360], width: 0.045 },
    // The shoulders and sides.
    { line: [[0.17, 0.05], [0.17, 0.42], [0.2, 0.52], [0.28, 0.59], [0.72, 0.59], [0.8, 0.52], [0.83, 0.42], [0.83, 0.05]], width: 0.045 },
    // The belt across the chest and the one across the lap.
    { line: [[0.27, 0.58], [0.66, 0.2]], width: 0.028 },
    { line: [[0.38, 0.58], [0.73, 0.24]], width: 0.028 },
    { line: [[0.18, 0.18], [0.6, 0.18]], width: 0.028 },
    { line: [[0.18, 0.08], [0.6, 0.08]], width: 0.028 },
    { line: rounded(0.61, 0.05, 0.77, 0.22, 0.02), width: 0.035, weight: 1.3, part: 'buckle' },
    { line: [[0.66, 0.135], [0.72, 0.135]], width: 0.035, weight: 1.3, part: 'buckle' },
  ],
  motion: { kind: 'pulse', part: 'buckle', centre: [0.69, 0.135], seconds: 2, amount: 0.12 },
};
