import type { Piece, Shape } from './shape';

const marker = (x: number, tip: number): Piece[] => [
  { arc: [x, tip + 0.31, 0.14, -28, 208], width: 0.046 },
  { line: [[x - 0.124, tip + 0.244], [x, tip], [x + 0.124, tip + 0.244]], width: 0.046 },
  { arc: [x, tip + 0.31, 0.045, 0, 360], width: 0.036 },
];

export const route: Shape = {
  id: 'route',
  label: 'Route',
  family: 'travel',
  keywords: ['routes', 'route', 'fastest route', 'best route', 'your route', 'miles away', 'driving distance', 'travel time', 'drive time', 'your commute', 'the commute', 'estimated arrival'],
  weak: ['how far', 'minutes away', 'miles', 'kilometers'],
  outline: [
    ...marker(0.18, 0.16),
    ...marker(0.8, 0.52),
    // The way between them, in dashes.
    { line: [[0.27, 0.07], [0.35, 0.07]], width: 0.045, weight: 1.4, part: 'dash1' },
    { line: [[0.44, 0.07], [0.52, 0.07]], width: 0.045, weight: 1.4, part: 'dash2' },
    { line: [[0.61, 0.07], [0.69, 0.07]], width: 0.045, weight: 1.4, part: 'dash3' },
    { arc: [0.77, 0.18, 0.11, -65, -20], width: 0.045, weight: 1.4, part: 'dash4' },
    { arc: [0.77, 0.18, 0.11, 25, 70], width: 0.045, weight: 1.4, part: 'dash5' },
    { line: [[0.71, 0.29], [0.63, 0.29]], width: 0.045, weight: 1.4, part: 'dash6' },
    { arc: [0.56, 0.38, 0.09, 250, 200], width: 0.045, weight: 1.4, part: 'dash7' },
    { arc: [0.56, 0.38, 0.09, 150, 95], width: 0.045, weight: 1.4, part: 'dash8' },
    { line: [[0.63, 0.47], [0.71, 0.47]], width: 0.045, weight: 1.4, part: 'dash9' },
  ],
  motion: { kind: 'signal', parts: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `dash${n}`), seconds: 3, low: 0.3 },
};
