import { around } from './draw';
import type { Piece, Shape } from './shape';

/** Round at both ends, and closed. */
const capsule = Array.from({ length: 26 }, (_, i) => (i < 13 ? around([0.5, 0.8], 0.17, i * 15) : around([0.5, 0.55], 0.17, i * 15 - 15)));

export const microphone: Shape = {
  id: 'microphone',
  label: 'Microphone',
  family: 'media',
  keywords: ['microphone', 'microphones', 'mic', 'karaoke', 'podcast', 'podcasts', 'voice recording', 'sing along'],
  outline: [
    { line: [...capsule, capsule[0]!], width: 0.045, weight: 1.2, part: 'head' },
    // The grille.
    ...[0.79, 0.69, 0.59].map((y): Piece => ({ line: [[0.42, y], [0.58, y]], width: 0.026, part: 'head' })),
    // The cradle and stand.
    { line: [[0.2, 0.64], [0.2, 0.53]], width: 0.045 },
    { arc: [0.5, 0.53, 0.3, 180, 360], width: 0.045 },
    { line: [[0.8, 0.53], [0.8, 0.64]], width: 0.045 },
    { line: [[0.5, 0.23], [0.5, 0.05]], width: 0.045 },
    { line: [[0.31, 0.05], [0.69, 0.05]], width: 0.045 },
  ],
  motion: { kind: 'pulse', part: 'head', centre: [0.5, 0.675], seconds: 1.4, amount: 0.05 },
};
