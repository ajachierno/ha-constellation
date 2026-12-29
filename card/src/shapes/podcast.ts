import { around, disc } from './draw';
import type { Piece, Shape } from './shape';

/** Round at both ends, and closed. */
const capsule = Array.from({ length: 26 }, (_, i) => (i < 13 ? around([0.4, 0.56], 0.12, i * 15) : around([0.4, 0.3], 0.12, i * 15 - 15)));
const waves = [0.23, 0.34].flatMap((radius, i): Piece[] => [
  { arc: [0.4, 0.43, radius, -38, 38], width: 0.036, part: `wave${i + 1}` },
  { arc: [0.4, 0.43, radius, 142, 218], width: 0.036, part: `wave${i + 1}` },
]);

/** A studio microphone hung from a desk arm, with sound going out from it. */
export const podcast: Shape = {
  id: 'podcast',
  label: 'Podcast',
  family: 'media',
  keywords: ['podcasts', 'podcast', 'podcast episode', 'podcast episodes', 'new podcast', 'your podcast', 'your podcasts', 'latest episode', 'podcaster', 'talk show', 'interview', 'interviews'],
  outline: [
    { line: [...capsule, capsule[0]!], width: 0.042, weight: 1.2 },
    { line: [[0.28, 0.42], [0.52, 0.42]], width: 0.028 },
    { line: [[0.35, 0.31], [0.45, 0.31]], width: 0.024 },
    ...waves,
    // The arm.
    { line: [[0.4, 0.68], [0.4, 0.84], [0.88, 0.94], [0.88, 0.06]], width: 0.036 },
    { fill: disc(0.4, 0.84, 0.035), weight: 1.4 },
    { fill: disc(0.88, 0.94, 0.035), weight: 1.4 },
    { line: [[0.77, 0.05], [0.98, 0.05]], width: 0.05 },
  ],
  motion: { kind: 'signal', parts: ['wave1', 'wave2'], seconds: 1.8, low: 0.15 },
};
