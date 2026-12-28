import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const lantern: Shape = {
  id: 'lantern',
  label: 'Lantern',
  family: 'home',
  keywords: ['lanterns', 'camping lantern', 'paper lantern', 'oil lamp'],
  weak: ['lantern'],
  outline: [
    { line: rounded(0.22, 0.03, 0.78, 0.15, 0.03), width: 0.042 },
    // The glass.
    { arc: [0.5, 0.37, 0.22, -62, 62], ry: 0.25, width: 0.035 },
    { arc: [0.5, 0.37, 0.22, 118, 242], ry: 0.25, width: 0.035 },
    // The cap, and the wires that hold it.
    { line: [[0.32, 0.6], [0.68, 0.6], [0.6, 0.72], [0.4, 0.72], [0.32, 0.6]], width: 0.038 },
    { line: [[0.43, 0.72], [0.43, 0.78], [0.57, 0.78], [0.57, 0.72]], width: 0.032 },
    ...mirrored([[0.25, 0.15], [0.17, 0.22], [0.17, 0.56], [0.25, 0.64], [0.35, 0.65]], { width: 0.034 }),
    // The handle.
    { arc: [0.5, 0.58, 0.33, 0, 180], ry: 0.39, width: 0.026 },
    {
      line: [[0.5, 0.5], [0.555, 0.39], [0.565, 0.32], [0.54, 0.26], [0.5, 0.24], [0.46, 0.26], [0.435, 0.32], [0.445, 0.39], [0.5, 0.5]],
      width: 0.032,
      weight: 1.4,
      part: 'flame',
    },
    { line: [[0.5, 0.24], [0.5, 0.15]], width: 0.03 },
  ],
  motion: [
    { kind: 'rock', seconds: 3.4, degrees: 9 },
    { kind: 'pulse', part: 'flame', centre: [0.5, 0.24], seconds: 1.3, amount: 0.1 },
  ],
};
