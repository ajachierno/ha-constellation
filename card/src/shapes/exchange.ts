import type { Shape } from './shape';

export const exchange: Shape = {
  id: 'exchange',
  label: 'Exchange',
  family: 'money',
  keywords: ['exchange rate', 'exchange rates', 'currency exchange', 'currency', 'currencies', 'foreign exchange', 'convert dollars', 'conversion rate', 'forex'],
  outline: [
    // A dollar at the top left and a euro at the bottom right.
    { arc: [0.25, 0.74, 0.22, 0, 360], width: 0.038 },
    { arc: [0.25, 0.782, 0.055, 25, 270], ry: 0.042, width: 0.03, weight: 1.4 },
    { arc: [0.25, 0.698, 0.055, 90, -155], ry: 0.042, width: 0.03, weight: 1.4 },
    { line: [[0.25, 0.87], [0.25, 0.61]], width: 0.022, weight: 1.4 },
    { arc: [0.75, 0.26, 0.22, 0, 360], width: 0.038 },
    { arc: [0.775, 0.26, 0.09, 50, 310], ry: 0.1, width: 0.032, weight: 1.4 },
    { line: [[0.64, 0.283], [0.78, 0.283]], width: 0.022, weight: 1.4 },
    { line: [[0.64, 0.237], [0.77, 0.237]], width: 0.022, weight: 1.4 },
    // One arrow each way.
    { line: [[0.56, 0.8], [0.79, 0.8], [0.79, 0.56]], width: 0.045, part: 'there' },
    { line: [[0.68, 0.66], [0.79, 0.55], [0.9, 0.66]], width: 0.045, part: 'there' },
    { line: [[0.44, 0.2], [0.21, 0.2], [0.21, 0.44]], width: 0.045, part: 'back' },
    { line: [[0.1, 0.34], [0.21, 0.45], [0.32, 0.34]], width: 0.045, part: 'back' },
  ],
  motion: { kind: 'signal', parts: ['there', 'back'], seconds: 2.6, low: 0.25 },
};
