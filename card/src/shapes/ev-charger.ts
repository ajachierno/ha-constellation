import { rounded } from './draw';
import type { Shape } from './shape';

export const evCharger: Shape = {
  id: 'ev-charger',
  label: 'Car charger',
  family: 'travel',
  keywords: ['ev charger', 'ev chargers', 'car charger', 'charging station', 'charging stations', 'electric car', 'electric vehicle', 'electric cars', 'charge the car'],
  weak: ['ev'],
  outline: [
    { line: rounded(0.1, 0.06, 0.58, 0.95, 0.08), width: 0.045 },
    { line: [[0.03, 0.05], [0.65, 0.05]], width: 0.045 },
    { line: rounded(0.19, 0.72, 0.49, 0.86, 0.02), width: 0.025 },
    { line: [[0.39, 0.64], [0.22, 0.39], [0.34, 0.39], [0.29, 0.18], [0.46, 0.45], [0.34, 0.45], [0.39, 0.64]], width: 0.032, weight: 1.4, part: 'bolt' },
    // The cable.
    { line: [[0.58, 0.46], [0.62, 0.46]], width: 0.032 },
    { arc: [0.62, 0.4, 0.06, 90, 0], width: 0.032 },
    { line: [[0.68, 0.4], [0.68, 0.26]], width: 0.032 },
    { arc: [0.765, 0.26, 0.085, 180, 360], width: 0.032 },
    { line: [[0.85, 0.26], [0.85, 0.52]], width: 0.032 },
    // The plug on the end of it.
    { line: [[0.77, 0.72], [0.77, 0.6], [0.81, 0.52], [0.89, 0.52], [0.93, 0.6], [0.93, 0.72], [0.77, 0.72]], width: 0.032 },
    { line: [[0.81, 0.72], [0.81, 0.82]], width: 0.032 },
    { line: [[0.89, 0.72], [0.89, 0.82]], width: 0.032 },
  ],
  motion: { kind: 'signal', parts: ['bolt'], seconds: 2, low: 0.25 },
};
