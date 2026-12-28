import type { Shape } from './shape';

export const pin: Shape = {
  id: 'pin',
  label: 'Map pin',
  family: 'travel',
  keywords: ['location', 'map', 'the address', 'your address', 'home address'],
  weak: ['address'],
  except: ['map out', 'map it out'],
  outline: [
    { arc: [0.5, 0.66, 0.3, -30, 210], width: 0.055, part: 'pin' },
    { line: [[0.24, 0.51], [0.5, 0.08]], width: 0.055, part: 'pin' },
    { line: [[0.76, 0.51], [0.5, 0.08]], width: 0.055, part: 'pin' },
    { arc: [0.5, 0.66, 0.12, 0, 360], width: 0.045, part: 'pin' },
    // The spot on the ground.
    { arc: [0.5, 0.06, 0.24, 0, 360], ry: 0.045, width: 0.02 },
  ],
  motion: { kind: 'shift', part: 'pin', seconds: 2.4, y: 0.035 },
};
