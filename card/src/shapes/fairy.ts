import { around, mirrored } from './draw';
import type { Shape } from './shape';

export const fairy: Shape = {
  id: 'fairy',
  label: 'Fairy',
  family: 'good news',
  keywords: ['fairy', 'fairies', 'tooth fairy', 'pixie', 'pixies', 'fairy godmother', 'fairy dust', 'pixie dust'],
  except: ['fairy lights', 'fairy light', 'pixie cut'],
  outline: [
    { arc: [0.5, 0.76, 0.095, 0, 360], width: 0.036 },
    { arc: [0.5, 0.9, 0.045, 0, 360], width: 0.03 },
    // Wings.
    ...mirrored([[0.44, 0.6], [0.36, 0.75], [0.24, 0.88], [0.1, 0.92], [0.04, 0.82], [0.07, 0.68], [0.17, 0.57], [0.3, 0.54], [0.44, 0.58]], { width: 0.036, part: 'wings' }),
    ...mirrored([[0.36, 0.63], [0.25, 0.72], [0.15, 0.8]], { width: 0.02, part: 'wings' }),
    // The dress, with a pointed hem.
    { line: [[0.45, 0.65], [0.45, 0.5], [0.3, 0.2], [0.4, 0.24], [0.5, 0.18], [0.6, 0.24], [0.7, 0.2], [0.55, 0.5], [0.55, 0.65], [0.45, 0.65]], width: 0.038 },
    { line: [[0.45, 0.5], [0.55, 0.5]], width: 0.026 },
    ...mirrored([[0.45, 0.2], [0.45, 0.05]], { width: 0.032 }),
    // Arms, and a wand.
    { line: [[0.45, 0.61], [0.33, 0.45], [0.23, 0.42]], width: 0.032 },
    { line: [[0.55, 0.61], [0.67, 0.45], [0.75, 0.44]], width: 0.032 },
    { line: [[0.72, 0.48], [0.83, 0.32]], width: 0.024 },
    { line: Array.from({ length: 11 }, (_, i) => around([0.87, 0.25], i % 2 ? 0.038 : 0.085, 90 + i * 36)), width: 0.026, weight: 1.4, part: 'star' },
  ],
  motion: [
    { kind: 'pulse', part: 'wings', centre: [0.5, 0.6], seconds: 0.8, amount: 0.08 },
    { kind: 'pulse', part: 'star', centre: [0.87, 0.25], seconds: 1.4, amount: 0.18 },
    { kind: 'bob', seconds: 2.6, y: 0.025 },
  ],
};
