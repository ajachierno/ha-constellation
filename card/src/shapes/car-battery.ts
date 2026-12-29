import type { Shape } from './shape';

export const carBattery: Shape = {
  id: 'car-battery',
  label: 'Car battery',
  family: 'travel',
  keywords: ['car battery', 'car batteries', 'jump start the car', 'jump start your car', 'jumper cables', 'jump leads', 'battery terminals', 'alternator'],
  outline: [
    { line: [[0.09, 0.62], [0.09, 0.12], [0.91, 0.12], [0.91, 0.62]], width: 0.045 },
    { line: [[0.04, 0.62], [0.96, 0.62], [0.96, 0.73], [0.04, 0.73], [0.04, 0.62]], width: 0.04 },
    // The terminals.
    { line: [[0.15, 0.74], [0.15, 0.86], [0.33, 0.86], [0.33, 0.74]], width: 0.045 },
    { line: [[0.67, 0.74], [0.67, 0.86], [0.85, 0.86], [0.85, 0.74]], width: 0.045 },
    // Minus and plus.
    { line: [[0.17, 0.38], [0.33, 0.38]], width: 0.045, weight: 1.4 },
    { line: [[0.67, 0.38], [0.83, 0.38]], width: 0.045, weight: 1.4 },
    { line: [[0.75, 0.3], [0.75, 0.46]], width: 0.045, weight: 1.4 },
    { line: [[0.54, 0.54], [0.42, 0.36], [0.57, 0.38], [0.46, 0.2]], width: 0.04, weight: 1.4, part: 'bolt' },
  ],
  motion: { kind: 'pulse', part: 'bolt', centre: [0.5, 0.37], seconds: 1.8, amount: 0.12 },
};
