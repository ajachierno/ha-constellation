import type { Shape } from './shape';

export const punchingBag: Shape = {
  id: 'punching-bag',
  label: 'Punching bag',
  family: 'good news',
  keywords: ['punching bag', 'punching bags', 'punch bag', 'heavy bag', 'speed bag'],
  outline: [
    // The hook and the chains.
    { line: [[0.34, 0.97], [0.66, 0.97]], width: 0.045 },
    { line: [[0.5, 0.97], [0.5, 0.88]], width: 0.03 },
    { line: [[0.31, 0.7], [0.5, 0.88], [0.69, 0.7]], width: 0.026 },
    { line: [[0.5, 0.88], [0.5, 0.64]], width: 0.022 },
    // The bag.
    { arc: [0.5, 0.7, 0.19, 0, 360], ry: 0.055, width: 0.036 },
    { line: [[0.31, 0.7], [0.31, 0.11]], width: 0.046 },
    { line: [[0.69, 0.7], [0.69, 0.11]], width: 0.046 },
    { arc: [0.5, 0.11, 0.19, 180, 360], ry: 0.065, width: 0.046 },
    { arc: [0.5, 0.56, 0.19, 180, 360], ry: 0.055, width: 0.026 },
    { arc: [0.5, 0.24, 0.19, 180, 360], ry: 0.055, width: 0.026 },
    // Where it was hit.
    { line: [[0.77, 0.42], [0.92, 0.42]], width: 0.03, part: 'hit' },
    { line: [[0.76, 0.5], [0.88, 0.59]], width: 0.03, part: 'hit' },
    { line: [[0.76, 0.34], [0.88, 0.25]], width: 0.03, part: 'hit' },
  ],
  motion: [
    { kind: 'rock', seconds: 1.8, degrees: 8 },
    { kind: 'pulse', part: 'hit', centre: [0.72, 0.42], seconds: 1.8, amount: 0.12 },
  ],
};
