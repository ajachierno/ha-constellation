import { mirrored } from './draw';
import type { Shape } from './shape';

export const barn: Shape = {
  id: 'barn',
  label: 'Barn',
  family: 'travel',
  keywords: ['barn', 'barns', 'barnyard', 'hayloft', 'livestock', 'horse stable', 'horse stables', 'bale of hay', 'bales of hay'],
  outline: [
    // The roof, with its two slopes to each side.
    { line: [[0.03, 0.5], [0.19, 0.78], [0.5, 0.95], [0.81, 0.78], [0.97, 0.5]], width: 0.048 },
    ...mirrored([[0.11, 0.6], [0.11, 0.06]], { width: 0.042 }),
    { line: [[0.04, 0.06], [0.96, 0.06]], width: 0.042 },
    // The doors.
    { line: [[0.28, 0.06], [0.28, 0.45], [0.72, 0.45], [0.72, 0.06]], width: 0.036 },
    { line: [[0.5, 0.06], [0.5, 0.45]], width: 0.032 },
    ...mirrored([[0.28, 0.06], [0.5, 0.45]], { width: 0.026 }),
    ...mirrored([[0.28, 0.45], [0.5, 0.06]], { width: 0.026 }),
    // The hatch to the loft.
    { line: [[0.41, 0.58], [0.41, 0.74], [0.59, 0.74], [0.59, 0.58], [0.41, 0.58]], width: 0.03 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 22 },
};
