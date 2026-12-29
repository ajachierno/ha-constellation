import type { Piece, Shape } from './shape';

/** Signals off both shoulders of the drop. */
const waves = [0.4, 0.51].flatMap((radius, i): Piece[] => [
  { arc: [0.5, 0.37, radius, 18, 55], width: 0.036, weight: 1.2, part: `wave${i + 1}` },
  { arc: [0.5, 0.37, radius, 125, 162], width: 0.036, weight: 1.2, part: `wave${i + 1}` },
]);

export const humiditySensor: Shape = {
  id: 'humidity-sensor',
  label: 'Humidity sensor',
  family: 'data',
  keywords: ['humidity sensor', 'humidity sensors', 'humidity level', 'humidity levels', 'relative humidity', 'indoor humidity', 'bathroom humidity', 'dew point', 'hygrometer'],
  outline: [
    { line: [[0.5, 0.97], [0.39, 0.77], [0.27, 0.57], [0.21, 0.42], [0.21, 0.29], [0.26, 0.17], [0.36, 0.08], [0.5, 0.04], [0.64, 0.08], [0.74, 0.17], [0.79, 0.29], [0.79, 0.42], [0.73, 0.57], [0.61, 0.77], [0.5, 0.97]], width: 0.048 },
    // A percent sign.
    { line: [[0.39, 0.19], [0.61, 0.52]], width: 0.038, weight: 1.2 },
    { arc: [0.39, 0.45, 0.06, 0, 360], width: 0.032 },
    { arc: [0.61, 0.26, 0.06, 0, 360], width: 0.032 },
    ...waves,
  ],
  motion: { kind: 'signal', parts: ['wave1', 'wave2'], seconds: 2, low: 0.15 },
};
