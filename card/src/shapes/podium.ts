import { around, disc, mirrored } from './draw';
import type { Shape } from './shape';

const star = Array.from({ length: 11 }, (_, i) => around([0.5, 0.36], i % 2 ? 0.042 : 0.1, 90 + i * 36));

/** A speaker's stand with two microphones. */
export const podium: Shape = {
  id: 'podium',
  label: 'Podium',
  family: 'media',
  keywords: ['podium', 'lectern', 'press conference', 'press conferences', 'press secretary', 'president', 'presidents', 'prime minister', 'spokesperson', 'keynote'],
  weak: ['speech', 'candidate', 'candidates'],
  except: ['presidents day'],
  outline: [
    // The desk top.
    { line: [[0.12, 0.6], [0.2, 0.7], [0.8, 0.7], [0.88, 0.6], [0.12, 0.6]], width: 0.042 },
    ...mirrored([[0.2, 0.6], [0.28, 0.12]], { width: 0.045 }),
    { line: [[0.18, 0.12], [0.18, 0.05], [0.82, 0.05], [0.82, 0.12], [0.18, 0.12]], width: 0.042 },
    { line: star, width: 0.026 },
    // The microphones on their necks.
    ...mirrored([[0.36, 0.7], [0.32, 0.8], [0.35, 0.87], [0.4, 0.9]], { width: 0.028 }),
    { fill: disc(0.425, 0.915, 0.042), weight: 1.8 },
    { fill: disc(0.575, 0.915, 0.042), weight: 1.8 },
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 30 },
  depth: 0.14,
};
