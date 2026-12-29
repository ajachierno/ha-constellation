import type { Shape } from './shape';

export const roadSign: Shape = {
  id: 'road-sign',
  label: 'Road sign',
  family: 'travel',
  keywords: ['road sign', 'road signs', 'traffic sign', 'traffic signs', 'street sign', 'street signs', 'winding road', 'winding roads', 'sharp bend', 'sharp curve', 'curvy road'],
  outline: [
    { line: [[0.5, 0.98], [0.84, 0.64], [0.5, 0.3], [0.16, 0.64], [0.5, 0.98]], width: 0.05 },
    { line: [[0.5, 0.9], [0.76, 0.64], [0.5, 0.38], [0.24, 0.64], [0.5, 0.9]], width: 0.018 },
    // A bend ahead.
    { line: [[0.44, 0.5], [0.44, 0.59], [0.55, 0.66], [0.55, 0.78]], width: 0.05, weight: 1.5 },
    { line: [[0.47, 0.72], [0.55, 0.8], [0.63, 0.72]], width: 0.04, weight: 1.5 },
    { line: [[0.47, 0.3], [0.47, 0.03]], width: 0.026 },
    { line: [[0.53, 0.3], [0.53, 0.03]], width: 0.026 },
    { line: [[0.32, 0.03], [0.68, 0.03]], width: 0.035 },
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 22 },
};
