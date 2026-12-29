import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

const waves = [0.13, 0.25, 0.37].map((radius, i): Piece => ({ arc: [0.5, 0.6, radius, 42, 138], width: 0.038, weight: 1.2, part: `wave${i + 1}` }));
const marks = [0.29, 0.37, 0.45].map((y): Piece => ({ line: [[0.6, y], [0.68, y]], width: 0.024 }));

export const temperatureSensor: Shape = {
  id: 'temperature-sensor',
  label: 'Temperature sensor',
  family: 'data',
  keywords: ['temperature sensor', 'temperature sensors', 'temp sensor', 'temp sensors', 'room temperature', 'indoor temperature', 'temperature reading', 'temperature readings', 'outdoor temperature'],
  outline: [
    { line: rounded(0.18, 0.03, 0.82, 0.62, 0.1), width: 0.045 },
    // The thermometer on its front.
    { arc: [0.47, 0.19, 0.09, 122, 418], width: 0.03 },
    { line: [[0.422, 0.266], [0.422, 0.49]], width: 0.03 },
    { arc: [0.47, 0.49, 0.048, 0, 180], width: 0.03 },
    { line: [[0.518, 0.49], [0.518, 0.266]], width: 0.03 },
    { fill: disc(0.47, 0.19, 0.045), weight: 1.6 },
    ...marks,
    ...waves,
  ],
  motion: { kind: 'signal', parts: ['wave1', 'wave2', 'wave3'], seconds: 2.2, low: 0.15 },
};
