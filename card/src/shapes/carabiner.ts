import type { Shape } from './shape';

export const carabiner: Shape = {
  id: 'carabiner',
  label: 'Carabiner',
  family: 'tools',
  keywords: ['carabiner', 'carabiners', 'rock climbing', 'rock climber', 'rock climbers', 'climbing gym', 'climbing wall', 'climbing rope', 'climbing gear', 'bouldering'],
  outline: [
    // The body, open on the right where the gate is.
    { arc: [0.52, 0.75, 0.21, 0, 150], width: 0.065 },
    { line: [[0.338, 0.855], [0.3, 0.76], [0.3, 0.42]], width: 0.065 },
    { arc: [0.45, 0.42, 0.15, 180, 360], width: 0.065 },
    // The gate, with its screw sleeve.
    { line: [[0.73, 0.75], [0.6, 0.42]], width: 0.036, part: 'gate' },
    { line: [[0.72, 0.61], [0.65, 0.44], [0.57, 0.47], [0.64, 0.64], [0.72, 0.61]], width: 0.026, part: 'gate' },
    // The rope through it.
    { line: [[0.33, 0.03], [0.34, 0.25], [0.38, 0.35], [0.45, 0.39], [0.52, 0.35], [0.56, 0.25], [0.57, 0.03]], width: 0.05 },
    { line: [[0.3, 0.1], [0.36, 0.14]], width: 0.018 },
    { line: [[0.54, 0.1], [0.6, 0.14]], width: 0.018 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 11 },
};
