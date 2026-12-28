import type { Shape } from './shape';

export const chickenWing: Shape = {
  id: 'chicken-wing',
  label: 'Chicken wing',
  family: 'home',
  keywords: ['chicken wing', 'chicken wings', 'hot wings', 'wings order', 'fried chicken', 'chicken', 'drumstick', 'drumsticks'],
  except: ['chicken coop', 'chicken pox'],
  outline: [
    // The meat, from the bone round and back.
    { line: [[0.35, 0.4], [0.34, 0.52], [0.36, 0.66], [0.42, 0.79], [0.52, 0.89], [0.65, 0.94], [0.78, 0.92], [0.88, 0.85], [0.94, 0.74], [0.94, 0.61], [0.88, 0.49], [0.78, 0.4], [0.65, 0.35], [0.52, 0.33], [0.41, 0.34], [0.35, 0.4]], width: 0.045 },
    // The bone and its two knuckles.
    { line: [[0.35, 0.4], [0.2, 0.25]], width: 0.038 },
    { line: [[0.41, 0.34], [0.26, 0.19]], width: 0.038 },
    { arc: [0.13, 0.22, 0.075, 25, 270], width: 0.038 },
    { arc: [0.22, 0.13, 0.075, 180, 425], width: 0.038 },
    { line: [[0.84, 0.72], [0.8, 0.79], [0.73, 0.83], [0.65, 0.84]], width: 0.028 },
    { line: [[0.47, 0.5], [0.51, 0.46]], width: 0.026 },
    { line: [[0.61, 0.5], [0.65, 0.46]], width: 0.026 },
    { line: [[0.5, 0.65], [0.54, 0.61]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 14 },
};
