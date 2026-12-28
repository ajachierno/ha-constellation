import { around } from './draw';
import type { Shape, XY } from './shape';

/** A star with four points. */
const star = (cx: number, cy: number, r: number): XY[] =>
  Array.from({ length: 9 }, (_, i) => around([cx, cy], i % 2 ? r * 0.35 : r, i * 45));

export const moon: Shape = {
  id: 'moon',
  label: 'Moon',
  family: 'time',
  keywords: ['bedtime', 'goodnight', 'good night', 'the moon'],
  // When something happens, more often than what it is about. Not "late" too: "late tonight" is only a time.
  weak: ['night', 'tonight', 'sleep'],
  except: ['over the moon'],
  outline: [
    // The edge of one circle, and the bite another takes out of it.
    { arc: [0.44, 0.48, 0.42, 78.8, 331.2], width: 0.05 },
    { arc: [0.639, 0.573, 0.34, 110.2, 299.8], width: 0.045 },
    { line: star(0.74, 0.74, 0.13), width: 0.025, weight: 1.2 },
    { line: star(0.9, 0.48, 0.08), width: 0.02, weight: 1.2 },
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 24 },
};
