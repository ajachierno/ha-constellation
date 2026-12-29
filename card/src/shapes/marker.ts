import { rounded } from './draw';
import type { Shape } from './shape';

/** A fat felt marker standing tip up, with its cap beside it. */
export const marker: Shape = {
  id: 'marker',
  label: 'Marker',
  family: 'tools',
  keywords: ['marker', 'markers', 'permanent marker', 'permanent markers', 'marker pen', 'felt tip', 'felt tips', 'felt tip pen'],
  except: ['mile marker', 'mile markers', 'map marker', 'grave marker', 'tumor marker', 'tumor markers', 'genetic marker', 'genetic markers'],
  outline: [
    { line: rounded(0.14, 0.04, 0.48, 0.6, 0.04), width: 0.045, weight: 1.2 },
    { line: [[0.14, 0.14], [0.48, 0.14]], width: 0.026 },
    { line: [[0.14, 0.48], [0.48, 0.48]], width: 0.026 },
    // The neck and the round felt tip.
    { line: [[0.19, 0.6], [0.19, 0.7], [0.25, 0.78], [0.37, 0.78], [0.43, 0.7], [0.43, 0.6]], width: 0.038 },
    { line: [[0.26, 0.78], [0.26, 0.88], [0.31, 0.95], [0.36, 0.88], [0.36, 0.78]], width: 0.034 },
    { fill: [[0.27, 0.79], [0.27, 0.88], [0.31, 0.93], [0.35, 0.88], [0.35, 0.79]], weight: 1.5 },
    // The cap and its clip.
    { line: [[0.58, 0.07], [0.58, 0.41], [0.62, 0.46], [0.8, 0.46], [0.84, 0.41], [0.84, 0.07], [0.58, 0.07]], width: 0.042, part: 'cap' },
    { line: [[0.84, 0.38], [0.92, 0.38], [0.92, 0.16]], width: 0.032, part: 'cap' },
  ],
  motion: { kind: 'bob', part: 'cap', seconds: 2.4, y: 0.025 },
};
