import type { Shape } from './shape';

export const mug: Shape = {
  id: 'mug',
  label: 'Mug',
  family: 'home',
  keywords: ['mug', 'mugs', 'coffee mug', 'coffee mugs', 'travel mug', 'hot chocolate', 'hot cocoa', 'cocoa', 'mug warmer'],
  except: ['mug shot', 'mug shots'],
  outline: [
    { arc: [0.38, 0.86, 0.32, 0, 360], ry: 0.075, width: 0.036 },
    { line: [[0.06, 0.86], [0.06, 0.16], [0.09, 0.09], [0.16, 0.06], [0.6, 0.06], [0.67, 0.09], [0.7, 0.16], [0.7, 0.86]], width: 0.046 },
    // The handle, inside and out.
    { line: [[0.7, 0.72], [0.84, 0.72], [0.93, 0.67], [0.97, 0.57], [0.97, 0.4], [0.93, 0.3], [0.84, 0.24], [0.7, 0.24]], width: 0.042 },
    { line: [[0.7, 0.61], [0.8, 0.61], [0.85, 0.57], [0.86, 0.5], [0.85, 0.4], [0.8, 0.35], [0.7, 0.35]], width: 0.03 },
    // A heart on the side.
    { line: [[0.38, 0.25], [0.24, 0.41], [0.22, 0.5], [0.26, 0.56], [0.32, 0.56], [0.38, 0.49], [0.44, 0.56], [0.5, 0.56], [0.54, 0.5], [0.52, 0.41], [0.38, 0.25]], width: 0.034, part: 'heart' },
  ],
  motion: { kind: 'pulse', part: 'heart', centre: [0.38, 0.42], seconds: 1.6, amount: 0.14 },
};
