import { disc } from './draw';
import type { Shape } from './shape';

export const stethoscope: Shape = {
  id: 'stethoscope',
  label: 'Stethoscope',
  family: 'home',
  keywords: ['doctor', 'doctors', "doctor's appointment", 'checkup', 'nurse', 'physician', 'stethoscope'],
  outline: [
    // From one ear down and round to the other.
    { line: [[0.23, 0.94], [0.12, 0.94], [0.12, 0.66]], width: 0.045 },
    { arc: [0.33, 0.66, 0.21, 180, 360], width: 0.045 },
    { line: [[0.54, 0.66], [0.54, 0.94], [0.43, 0.94]], width: 0.045 },
    // The tube to the chest piece.
    { line: [[0.33, 0.45], [0.33, 0.27]], width: 0.045 },
    { arc: [0.555, 0.27, 0.225, 180, 360], width: 0.045 },
    { line: [[0.78, 0.27], [0.78, 0.43]], width: 0.045 },
    { arc: [0.78, 0.55, 0.12, 0, 360], width: 0.045, weight: 1.2, part: 'chest' },
    { fill: disc(0.78, 0.55, 0.05), weight: 1.6, part: 'chest' },
 ],
  motion: { kind: 'pulse', part: 'chest', centre: [0.78, 0.55], seconds: 1.6, amount: 0.18 },
};
