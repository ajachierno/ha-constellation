import { rounded } from './draw';
import type { Shape } from './shape';

export const candle: Shape = {
  id: 'candle',
  label: 'Candle',
  family: 'home',
  keywords: ['candle', 'candles', 'candlelight', 'candle light', 'scented candle'],
  outline: [
    { line: [[0.34, 0.2], [0.34, 0.6], [0.66, 0.6], [0.66, 0.2]], width: 0.042 },
    // Wax that has run down.
    { line: [[0.34, 0.6], [0.4, 0.53], [0.44, 0.44], [0.48, 0.44], [0.51, 0.53], [0.56, 0.5], [0.6, 0.53], [0.66, 0.6]], width: 0.026 },
    { line: [[0.5, 0.6], [0.5, 0.7]], width: 0.026 },
    {
      line: [[0.5, 0.98], [0.56, 0.88], [0.595, 0.79], [0.575, 0.715], [0.5, 0.68], [0.425, 0.715], [0.405, 0.79], [0.44, 0.88], [0.5, 0.98]],
      width: 0.036,
      weight: 1.4,
      part: 'flame',
    },
    // The dish, with a ring to hold it by.
    { line: rounded(0.12, 0.12, 0.8, 0.2, 0.035), width: 0.036 },
    { line: [[0.24, 0.12], [0.3, 0.04], [0.62, 0.04], [0.68, 0.12]], width: 0.036 },
    { arc: [0.87, 0.18, 0.075, 0, 360], width: 0.032 },
  ],
  motion: [
    { kind: 'pulse', part: 'flame', centre: [0.5, 0.68], seconds: 1.3, amount: 0.09 },
    { kind: 'bob', part: 'flame', seconds: 2.1, x: 0.008 },
  ],
};
