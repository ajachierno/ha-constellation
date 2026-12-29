import type { Shape } from './shape';

export const parkingMeter: Shape = {
  id: 'parking-meter',
  label: 'Parking meter',
  family: 'travel',
  keywords: ['parking meter', 'parking meters', 'feed the meter', 'meter runs out', 'parking fee', 'parking fees', 'pay for parking', 'paid parking', 'parking fine', 'street parking'],
  outline: [
    // The head.
    { line: [[0.32, 0.4], [0.24, 0.5], [0.24, 0.72]], width: 0.045 },
    { arc: [0.5, 0.72, 0.26, 180, 0], width: 0.045 },
    { line: [[0.76, 0.72], [0.76, 0.5], [0.68, 0.4], [0.32, 0.4]], width: 0.045 },
    // The dial behind its window.
    { arc: [0.5, 0.71, 0.17, 180, 0], width: 0.028 },
    { line: [[0.33, 0.71], [0.67, 0.71]], width: 0.028 },
    { line: [[0.5, 0.72], [0.58, 0.83]], width: 0.026, weight: 1.4 },
    // The slot, and a coin on its way to it.
    { line: [[0.62, 0.49], [0.62, 0.61]], width: 0.032, weight: 1.4 },
    { line: [[0.35, 0.5], [0.52, 0.5], [0.52, 0.6], [0.35, 0.6], [0.35, 0.5]], width: 0.022 },
    { arc: [0.9, 0.55, 0.07, 0, 360], width: 0.03, weight: 1.3, part: 'coin' },
    // The post.
    { line: [[0.45, 0.39], [0.45, 0.04]], width: 0.032 },
    { line: [[0.55, 0.39], [0.55, 0.04]], width: 0.032 },
    { line: [[0.34, 0.03], [0.66, 0.03]], width: 0.045 },
  ],
  motion: { kind: 'shift', part: 'coin', seconds: 2.8, x: -0.1 },
};
