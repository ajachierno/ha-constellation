import { rounded } from './draw';
import type { Shape } from './shape';

export const briefcase: Shape = {
  id: 'briefcase',
  label: 'Briefcase',
  family: 'travel',
  keywords: ['briefcase', 'workday', 'work day', 'at work', 'business trip', 'job interview', 'coworker', 'coworkers'],
  weak: ['office', 'business', 'job'],
  outline: [
    { line: rounded(0.05, 0.12, 0.95, 0.72, 0.07), width: 0.048 },
    { line: [[0.34, 0.72], [0.34, 0.83], [0.38, 0.88], [0.62, 0.88], [0.66, 0.83], [0.66, 0.72]], width: 0.048 },
    // The seam, with the clasp in the middle of it.
    { line: [[0.05, 0.46], [0.42, 0.4]], width: 0.034 },
    { line: [[0.95, 0.46], [0.58, 0.4]], width: 0.034 },
    { line: rounded(0.42, 0.33, 0.58, 0.47, 0.025), width: 0.034, weight: 1.3 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 7 },
};
