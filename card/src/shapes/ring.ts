import type { Shape } from './shape';

export const ring: Shape = {
  id: 'ring',
  label: 'Diamond ring',
  family: 'good news',
  // Not "ring" by itself, which is what a phone or a doorbell does.
  keywords: ['wedding ring', 'engagement ring', 'wedding', 'weddings', 'engaged', 'engagement', 'proposal', 'jewelry'],
  weak: ['married'],
  outline: [
    { arc: [0.5, 0.34, 0.31, 0, 360], width: 0.04 },
    { arc: [0.5, 0.34, 0.235, 0, 360], width: 0.025 },
    { line: [[0.5, 0.64], [0.28, 0.84], [0.38, 0.97], [0.62, 0.97], [0.72, 0.84], [0.5, 0.64]], width: 0.038, weight: 1.3, part: 'stone' },
    { line: [[0.28, 0.84], [0.72, 0.84]], width: 0.022, part: 'stone' },
    { line: [[0.38, 0.97], [0.42, 0.84], [0.5, 0.66], [0.58, 0.84], [0.62, 0.97]], width: 0.018, part: 'stone' },
  ],
  motion: [
    { kind: 'sway', seconds: 5.5, degrees: 34 },
    { kind: 'signal', parts: ['stone'], seconds: 2.4, low: 0.4 },
  ],
};
