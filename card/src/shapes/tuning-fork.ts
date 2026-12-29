import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const BEND: XY = [0.5, 0.48];
const wave = (radius: number, part: string): Piece[] => [
  { arc: [0.6, 0.74, radius, -42, 42], width: 0.034, part },
  { arc: [0.4, 0.74, radius, 138, 222], width: 0.034, part },
];

export const tuningFork: Shape = {
  id: 'tuning-fork',
  label: 'Tuning fork',
  family: 'media',
  keywords: ['tuning fork', 'tuning forks', 'out of tune', 'perfect pitch', 'concert pitch', 'resonance', 'tune your guitar', 'tuning your guitar'],
  outline: [
    // Two prongs, each a bar with a gap between.
    {
      line: [[0.35, 0.95], [0.35, 0.48], ...Array.from({ length: 13 }, (_, i) => around(BEND, 0.15, 180 + i * 15)), [0.65, 0.95], [0.57, 0.95], [0.57, 0.48], ...Array.from({ length: 13 }, (_, i) => around(BEND, 0.07, -i * 15)), [0.43, 0.95], [0.35, 0.95]],
      width: 0.034,
    },
    // The stem.
    { line: [[0.5, 0.33], [0.5, 0.11]], width: 0.06, weight: 1.4 },
    { fill: disc(0.5, 0.075, 0.05), weight: 1.4 },
    ...wave(0.17, 'wave1'),
    ...wave(0.27, 'wave2'),
    ...wave(0.37, 'wave3'),
  ],
  motion: { kind: 'signal', parts: ['wave1', 'wave2', 'wave3'], seconds: 1.8, low: 0.12 },
};
