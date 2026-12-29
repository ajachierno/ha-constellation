import type { Shape } from './shape';

export const steeringWheel: Shape = {
  id: 'steering-wheel',
  label: 'Steering wheel',
  family: 'travel',
  keywords: ['steering wheel', 'steering wheels', 'behind the wheel', 'power steering', 'driving lesson', 'driving lessons', 'driving test'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.05 },
    { arc: [0.5, 0.5, 0.36, 0, 360], width: 0.02 },
    // The pad in the middle, with a spoke to each side and one down.
    { line: [[0.36, 0.6], [0.64, 0.6], [0.67, 0.48], [0.58, 0.36], [0.42, 0.36], [0.33, 0.48], [0.36, 0.6]], width: 0.035 },
    { line: [[0.36, 0.6], [0.15, 0.57]], width: 0.03 },
    { line: [[0.33, 0.48], [0.14, 0.46]], width: 0.03 },
    { line: [[0.64, 0.6], [0.85, 0.57]], width: 0.03 },
    { line: [[0.67, 0.48], [0.86, 0.46]], width: 0.03 },
    { line: [[0.44, 0.36], [0.45, 0.15]], width: 0.03 },
    { line: [[0.56, 0.36], [0.55, 0.15]], width: 0.03 },
    { arc: [0.5, 0.49, 0.045, 0, 360], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 24 },
};
