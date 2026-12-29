import { rounded } from './draw';
import type { Shape } from './shape';

/** A badge with a photo, on a lanyard. */
export const nameBadge: Shape = {
  id: 'name-badge',
  label: 'Name badge',
  family: 'data',
  keywords: ['name badge', 'name badges', 'name tag', 'name tags', 'lanyard', 'lanyards', 'visitor pass', 'visitor badge', 'employee badge', 'id badge'],
  outline: [
    // The strap and the clip.
    { line: [[0.2, 0.97], [0.47, 0.76]], width: 0.05 },
    { line: [[0.8, 0.97], [0.53, 0.76]], width: 0.05 },
    { line: [[0.46, 0.77], [0.54, 0.77], [0.54, 0.63], [0.46, 0.63], [0.46, 0.77]], width: 0.028 },
    // The card, with the slot for the clip.
    { line: rounded(0.16, 0.04, 0.84, 0.68, 0.05), width: 0.045, weight: 1.2 },
    // The photo.
    { arc: [0.36, 0.45, 0.06, 0, 360], width: 0.03 },
    { arc: [0.36, 0.24, 0.11, 0, 180], width: 0.03 },
    { line: [[0.25, 0.24], [0.47, 0.24]], width: 0.026 },
    // The name.
    { line: [[0.56, 0.46], [0.75, 0.46]], width: 0.042 },
    { line: [[0.56, 0.35], [0.75, 0.35]], width: 0.026 },
    { line: [[0.56, 0.26], [0.69, 0.26]], width: 0.026 },
    { line: [[0.25, 0.13], [0.75, 0.13]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 7 },
};
