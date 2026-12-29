import type { Piece, Shape } from './shape';

export const metronome: Shape = {
  id: 'metronome',
  label: 'Metronome',
  family: 'media',
  keywords: ['metronome', 'metronomes', 'tempo', 'keep the beat', 'keeping the beat', 'time signature'],
  outline: [
    // The tall case and its foot.
    { line: [[0.16, 0.08], [0.36, 0.94], [0.64, 0.94], [0.84, 0.08], [0.16, 0.08]], width: 0.045, weight: 1.2 },
    { line: [[0.22, 0.28], [0.78, 0.28]], width: 0.038 },
    { line: [[0.12, 0.04], [0.88, 0.04]], width: 0.04 },
    // The scale up the middle.
    ...[0.4, 0.5, 0.6, 0.7, 0.8].map((y): Piece => ({ line: [[0.44, y], [0.51, y]], width: 0.022 })),
    // The arm, with its sliding weight.
    { line: [[0.49, 0.29], [0.76, 0.96]], width: 0.034, weight: 1.4, part: 'arm' },
    { fill: [[0.61, 0.73], [0.7, 0.69], [0.725, 0.77], [0.65, 0.8]], weight: 1.6, part: 'arm' },
    // The winding key.
    { line: [[0.44, 0.18], [0.56, 0.18]], width: 0.045, weight: 1.3 },
  ],
  motion: { kind: 'bob', part: 'arm', seconds: 1.2, x: 0.05 },
};
