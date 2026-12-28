import { mirrored } from './draw';
import type { Shape } from './shape';

export const chair: Shape = {
  id: 'chair',
  label: 'Chair',
  family: 'home',
  keywords: ['chair', 'chairs', 'armchair', 'armchairs', 'dining chair', 'dining chairs'],
  weak: ['dining room'],
  except: ['chair lift', 'chair of', 'committee chair'],
  outline: [
    // The back.
    ...mirrored([[0.26, 0.47], [0.24, 0.95]], { width: 0.05 }),
    { line: [[0.24, 0.91], [0.76, 0.91]], width: 0.055 },
    { line: [[0.25, 0.76], [0.75, 0.76]], width: 0.04 },
    { line: [[0.255, 0.61], [0.745, 0.61]], width: 0.04 },
    // The seat, seen a little from above.
    { line: [[0.26, 0.47], [0.74, 0.47], [0.86, 0.35], [0.14, 0.35], [0.26, 0.47]], width: 0.05 },
    // The legs, front and back.
    ...mirrored([[0.17, 0.35], [0.15, 0.04]], { width: 0.05 }),
    ...mirrored([[0.32, 0.35], [0.31, 0.14]], { width: 0.036 }),
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 38 },
  depth: 0.14,
};
