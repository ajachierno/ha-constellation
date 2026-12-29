import type { Shape } from './shape';

const part = 'jumper';

export const trampoline: Shape = {
  id: 'trampoline',
  label: 'Trampoline',
  family: 'good news',
  keywords: ['trampoline', 'trampolines', 'trampoline park', 'bounce house', 'bouncy castle'],
  outline: [
    // The frame, the mat and the legs.
    { arc: [0.5, 0.3, 0.46, 0, 360], ry: 0.13, width: 0.045 },
    { arc: [0.5, 0.3, 0.35, 0, 360], ry: 0.08, width: 0.022 },
    { line: [[0.06, 0.26], [0.1, 0.04], [0.24, 0.04], [0.27, 0.18]], width: 0.036 },
    { line: [[0.94, 0.26], [0.9, 0.04], [0.76, 0.04], [0.73, 0.18]], width: 0.036 },
    // Someone in the air above it.
    { arc: [0.5, 0.86, 0.07, 0, 360], width: 0.036, part },
    { line: [[0.5, 0.78], [0.5, 0.62]], width: 0.045, part },
    { line: [[0.28, 0.88], [0.39, 0.74], [0.5, 0.74], [0.61, 0.74], [0.72, 0.88]], width: 0.036, part },
    { line: [[0.34, 0.49], [0.38, 0.6], [0.5, 0.62], [0.62, 0.6], [0.66, 0.49]], width: 0.036, part },
  ],
  motion: { kind: 'bob', part, seconds: 1.4, y: 0.05 },
};
