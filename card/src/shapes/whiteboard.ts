import type { Shape } from './shape';

/** A board on wheels, with a plan drawn on it. */
export const whiteboard: Shape = {
  id: 'whiteboard',
  label: 'Whiteboard',
  family: 'tools',
  keywords: ['whiteboard', 'whiteboards', 'dry erase', 'dry erase board', 'brainstorm', 'brainstorming', 'brainstorming session'],
  outline: [
    { line: [[0.03, 0.33], [0.97, 0.33], [0.97, 0.95], [0.03, 0.95], [0.03, 0.33]], width: 0.045, weight: 1.2 },
    // The plan: a box, an arrow, a circle, and notes under them.
    { line: [[0.12, 0.65], [0.34, 0.65], [0.34, 0.84], [0.12, 0.84], [0.12, 0.65]], width: 0.028, part: 'one' },
    { line: [[0.41, 0.745], [0.58, 0.745]], width: 0.028, part: 'two' },
    { line: [[0.52, 0.8], [0.59, 0.745], [0.52, 0.69]], width: 0.028, part: 'two' },
    { arc: [0.76, 0.745, 0.105, 0, 360], width: 0.028, part: 'three' },
    { line: [[0.12, 0.49], [0.18, 0.54], [0.24, 0.47], [0.3, 0.54], [0.36, 0.47], [0.42, 0.54], [0.48, 0.49]], width: 0.026, part: 'one' },
    { line: [[0.6, 0.5], [0.87, 0.5]], width: 0.026, part: 'three' },
    // The tray.
    { line: [[0.24, 0.27], [0.76, 0.27]], width: 0.036 },
    // The legs and wheels.
    { line: [[0.16, 0.33], [0.16, 0.12]], width: 0.036 },
    { line: [[0.84, 0.33], [0.84, 0.12]], width: 0.036 },
    { line: [[0.06, 0.12], [0.26, 0.12]], width: 0.036 },
    { line: [[0.74, 0.12], [0.94, 0.12]], width: 0.036 },
    ...[0.08, 0.24, 0.76, 0.92].map((x) => ({ arc: [x, 0.07, 0.025, 0, 360] as const, width: 0.022 })),
  ],
  motion: { kind: 'signal', parts: ['one', 'two', 'three'], seconds: 3.2, low: 0.35 },
};
