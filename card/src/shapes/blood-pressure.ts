import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const DIAL: XY = [0.7, 0.24];

export const bloodPressure: Shape = {
  id: 'blood-pressure',
  label: 'Blood pressure cuff',
  family: 'data',
  keywords: ['blood pressure', 'blood pressure cuff', 'blood pressure monitor', 'blood pressure reading', 'blood pressure readings', 'high blood pressure', 'low blood pressure', 'hypertension', 'systolic', 'diastolic'],
  outline: [
    // The arm, and the cuff round it.
    { line: [[0.03, 0.9], [0.22, 0.92]], width: 0.038 },
    { line: [[0.03, 0.64], [0.22, 0.62]], width: 0.038 },
    { line: [[0.76, 0.91], [0.97, 0.87]], width: 0.038 },
    { line: [[0.76, 0.63], [0.97, 0.67]], width: 0.038 },
    { line: rounded(0.22, 0.56, 0.76, 0.97, 0.05), width: 0.046 },
    { line: [[0.6, 0.97], [0.6, 0.56]], width: 0.026 },
    // The tubes to the dial and the bulb.
    { line: [[0.5, 0.56], [0.51, 0.5], [0.56, 0.45], [0.63, 0.46], [0.69, 0.44]], width: 0.028 },
    { line: [[0.36, 0.56], [0.36, 0.48], [0.32, 0.42], [0.25, 0.38]], width: 0.028 },
    { arc: [0.23, 0.21, 0.11, 0, 360], ry: 0.165, width: 0.042 },
    // The dial.
    { arc: [...DIAL, 0.2, 0, 360], width: 0.044 },
    ...[210, 150, 90, 30, -30].map((turn): Piece => ({ line: [around(DIAL, 0.125, turn), around(DIAL, 0.158, turn)], width: 0.02 })),
    { line: [DIAL, around(DIAL, 0.13, 55)], width: 0.032, weight: 1.5, part: 'needle' },
    { fill: disc(...DIAL, 0.028), weight: 2 },
  ],
  motion: { kind: 'hands', pivot: DIAL, turns: { needle: 5 } },
};
