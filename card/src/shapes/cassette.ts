import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A reel: its rim, and the teeth that turn. */
const reel = (middle: XY, part: string): Piece[] => [
  { arc: [...middle, 0.095, 0, 360], width: 0.032 },
  ...[0, 60, 120, 180, 240, 300].map((turn): Piece => ({
    line: [around(middle, 0.04, turn), around(middle, 0.08, turn)],
    width: 0.026,
    weight: 1.3,
    part,
  })),
];

export const cassette: Shape = {
  id: 'cassette',
  label: 'Cassette',
  family: 'media',
  keywords: ['cassette', 'cassettes', 'cassette tape', 'cassette tapes', 'cassette player', 'mixtape', 'mixtapes', 'tape deck', 'eighties music'],
  except: ['bike cassette', 'rear cassette'],
  outline: [
    { line: rounded(0.03, 0.18, 0.97, 0.82, 0.05), width: 0.044, weight: 1.2 },
    // The label, with a line to write on.
    { line: rounded(0.12, 0.34, 0.88, 0.74, 0.03), width: 0.03 },
    { line: [[0.2, 0.67], [0.8, 0.67]], width: 0.022 },
    ...reel([0.3, 0.51], 'left'),
    ...reel([0.7, 0.51], 'right'),
    // The window on the tape between the reels.
    { line: [[0.43, 0.45], [0.57, 0.45], [0.57, 0.57], [0.43, 0.57], [0.43, 0.45]], width: 0.024 },
    // The foot where the tape shows.
    { line: [[0.22, 0.18], [0.27, 0.29], [0.73, 0.29], [0.78, 0.18]], width: 0.034 },
    { fill: disc(0.4, 0.235, 0.02), weight: 1.6 },
    { fill: disc(0.6, 0.235, 0.02), weight: 1.6 },
  ],
  motion: { kind: 'hands', pivot: [0.3, 0.51], turns: { left: 3, right: 3 }, pivots: { right: [0.7, 0.51] } },
};
