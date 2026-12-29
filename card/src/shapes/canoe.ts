import type { Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.022 * Math.sin(x * 26)];
  });

/** Both ends curl up, it is open on top, and a paddle leans in it. */
export const canoe: Shape = {
  id: 'canoe',
  label: 'Canoe',
  family: 'travel',
  keywords: ['canoe', 'canoes', 'canoeing', 'canoe trip', 'canoe rental', 'canoe paddle'],
  outline: [
    { line: [[0.06, 0.68], [0.12, 0.6], [0.24, 0.52], [0.38, 0.48], [0.5, 0.47], [0.62, 0.48], [0.76, 0.52], [0.88, 0.6], [0.94, 0.68]], width: 0.045, part: 'boat' },
    { line: [[0.06, 0.68], [0.02, 0.58], [0.05, 0.42], [0.13, 0.29], [0.26, 0.22], [0.74, 0.22], [0.87, 0.29], [0.95, 0.42], [0.98, 0.58], [0.94, 0.68]], width: 0.045, part: 'boat' },
    { line: [[0.06, 0.52], [0.16, 0.43], [0.3, 0.38], [0.5, 0.365], [0.7, 0.38], [0.84, 0.43], [0.94, 0.52]], width: 0.022, part: 'boat' },
    // The paddle, blade up.
    { line: [[0.46, 0.48], [0.62, 0.74]], width: 0.036, weight: 1.2, part: 'boat' },
    { line: [[0.62, 0.74], [0.6, 0.83], [0.67, 0.94], [0.74, 0.96], [0.77, 0.9], [0.71, 0.78], [0.62, 0.74]], width: 0.034, weight: 1.2, part: 'boat' },
    { line: wave(0.1, 0.02, 0.98), width: 0.032, part: 'sea' },
  ],
  motion: [
    { kind: 'bob', seconds: 3, y: 0.02, part: 'boat' },
    { kind: 'bob', seconds: 3.4, x: 0.02, part: 'sea' },
  ],
};
