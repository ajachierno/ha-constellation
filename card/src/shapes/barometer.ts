import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const DIAL: XY = [0.5, 0.3];
const ticks = Array.from({ length: 9 }, (_, i): Piece => {
  const a = 210 - i * 30;
  return { line: [around(DIAL, 0.17, a), around(DIAL, i % 2 ? 0.195 : 0.21, a)], width: 0.02 };
});

/** The kind that hangs in a hall, with a dial below and a thermometer above. */
export const barometer: Shape = {
  id: 'barometer',
  label: 'Barometer',
  family: 'weather',
  keywords: ['barometer', 'barometers', 'barometric pressure', 'atmospheric pressure', 'air pressure', 'millibars', 'hectopascals', 'low pressure system', 'high pressure system', 'pressure is falling', 'pressure is rising'],
  except: ['tire air pressure', 'air pressure in your tires', 'air pressure in the tires'],
  outline: [
    { arc: [...DIAL, 0.27, 112, 428], width: 0.048 },
    ...ticks,
    { line: [around(DIAL, 0.07, 230), around(DIAL, 0.16, 50)], width: 0.034, weight: 1.5, part: 'needle' },
    { fill: disc(...DIAL, 0.034), weight: 1.8 },
    // The neck, with a cap on top.
    { line: [[0.399, 0.55], [0.41, 0.64], [0.38, 0.86], [0.33, 0.9], [0.5, 0.98], [0.67, 0.9], [0.62, 0.86], [0.59, 0.64], [0.601, 0.55]], width: 0.044 },
    // The thermometer.
    { line: [[0.48, 0.66], [0.48, 0.87]], width: 0.028 },
    ...[0.73, 0.79, 0.85].map((y): Piece => ({ line: [[0.52, y], [0.56, y]], width: 0.018 })),
    { fill: disc(0.48, 0.65, 0.034), weight: 1.8 },
  ],
  motion: [
    { kind: 'rock', seconds: 4.5, degrees: 5 },
    { kind: 'bob', seconds: 3, x: 0.02, part: 'needle' },
  ],
};
