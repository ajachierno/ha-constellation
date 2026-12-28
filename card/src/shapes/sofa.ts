import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const sofa: Shape = {
  id: 'sofa',
  label: 'Sofa',
  family: 'home',
  keywords: ['sofa', 'sofas', 'couch', 'couches', 'loveseat'],
  // Room names come up beside nearly every light, so they do not count alone.
  weak: ['living room', 'family room'],
  outline: [
    // The back, which shows between the arms.
    { line: [[0.14, 0.6], [0.14, 0.75], [0.17, 0.81], [0.23, 0.84], [0.77, 0.84], [0.83, 0.81], [0.86, 0.75], [0.86, 0.6]], width: 0.045 },
    { line: [[0.5, 0.84], [0.5, 0.5]], width: 0.028 },
    // The arms.
    { line: rounded(0.03, 0.22, 0.22, 0.6, 0.08), width: 0.045 },
    { line: rounded(0.78, 0.22, 0.97, 0.6, 0.08), width: 0.045 },
    // The seat cushions.
    { line: [[0.22, 0.5], [0.78, 0.5]], width: 0.035 },
    { line: [[0.22, 0.36], [0.78, 0.36]], width: 0.035 },
    { line: [[0.5, 0.5], [0.5, 0.36]], width: 0.028 },
    { line: [[0.22, 0.22], [0.78, 0.22]], width: 0.045 },
    ...mirrored([[0.12, 0.22], [0.12, 0.13]], { width: 0.045 }),
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 26 },
  depth: 0.16,
};
