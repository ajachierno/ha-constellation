import { rounded } from './draw';
import type { Piece, Shape } from './shape';

export const hospitalBed: Shape = {
  id: 'hospital-bed',
  label: 'Hospital bed',
  family: 'home',
  keywords: ['hospital bed', 'hospital beds', 'hospital room', 'the patient', 'patients', 'hospitalized', 'intensive care', 'bedridden', 'bed rest', 'recovery room', 'iv drip'],
  outline: [
    // The mattress, raised at the head.
    { line: [[0.07, 0.68], [0.32, 0.42], [0.9, 0.42]], width: 0.06 },
    // Whoever is in it, under the blanket.
    { arc: [0.24, 0.72, 0.075, 0, 360], width: 0.036 },
    { line: [[0.33, 0.62], [0.45, 0.53], [0.62, 0.57], [0.78, 0.53], [0.84, 0.44]], width: 0.036 },
    // The frame, the foot of the bed and the wheels.
    { line: [[0.92, 0.6], [0.92, 0.28]], width: 0.042 },
    { line: [[0.1, 0.28], [0.92, 0.28]], width: 0.042 },
    { line: [[0.3, 0.42], [0.3, 0.28]], width: 0.03 },
    ...[0.2, 0.82].flatMap((x): Piece[] => [
      { line: [[x, 0.28], [x, 0.16]], width: 0.03 },
      { arc: [x, 0.1, 0.055, 0, 360], width: 0.034 },
    ]),
    // The drip on its stand.
    { line: [[0.6, 0.66], [0.6, 0.97], [0.74, 0.97]], width: 0.026 },
    { line: rounded(0.67, 0.74, 0.81, 0.93, 0.03), width: 0.03 },
    { line: [[0.74, 0.68], [0.74, 0.63]], width: 0.03, part: 'drip' },
  ],
  motion: { kind: 'fall', parts: ['drip'], seconds: 1.8, distance: 0.05 },
};
