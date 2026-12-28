import type { Shape } from './shape';

export const magnet: Shape = {
  id: 'magnet',
  label: 'Magnet',
  family: 'tools',
  keywords: ['magnet', 'magnets', 'magnetic', 'magnetism', 'magnetic field'],
  weak: ['attract', 'attracts'],
  outline: [
    { arc: [0.5, 0.41, 0.38, 180, 360], width: 0.045 },
    { arc: [0.5, 0.41, 0.17, 180, 360], width: 0.04 },
    { line: [[0.12, 0.41], [0.12, 0.76], [0.33, 0.76], [0.33, 0.41]], width: 0.045 },
    { line: [[0.88, 0.41], [0.88, 0.76], [0.67, 0.76], [0.67, 0.41]], width: 0.045 },
    // The tips.
    { line: [[0.12, 0.59], [0.33, 0.59]], width: 0.03 },
    { line: [[0.67, 0.59], [0.88, 0.59]], width: 0.03 },
    { fill: [[0.14, 0.61], [0.14, 0.74], [0.31, 0.74], [0.31, 0.61]], weight: 0.6 },
    { fill: [[0.69, 0.61], [0.69, 0.74], [0.86, 0.74], [0.86, 0.61]], weight: 0.6 },
    // The pull.
    ...[0.225, 0.775].flatMap((x) => [
      { line: [[x, 0.85], [x, 0.98]] as const, width: 0.03, part: 'pull' },
      { line: [[x - 0.09, 0.85], [x - 0.15, 0.95]] as const, width: 0.03, part: 'pull' },
      { line: [[x + 0.09, 0.85], [x + 0.15, 0.95]] as const, width: 0.03, part: 'pull' },
    ]),
  ],
  motion: { kind: 'signal', parts: ['pull'], seconds: 1.6, low: 0.2 },
};
