import type { Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.022 * Math.sin(x * 26)];
  });

/** Bow up, motor down at the back, and spray flying. */
export const speedboat: Shape = {
  id: 'speedboat',
  label: 'Speedboat',
  family: 'travel',
  keywords: ['speedboat', 'speedboats', 'speed boat', 'speed boats', 'powerboat', 'powerboats', 'power boat', 'motorboats', 'motor boat', 'outboard motor', 'wakeboarding', 'water skiing'],
  outline: [
    { line: [[0.2, 0.24], [0.17, 0.46], [0.5, 0.55], [0.98, 0.76], [0.84, 0.5], [0.66, 0.33], [0.46, 0.25], [0.2, 0.24]], width: 0.045, part: 'boat' },
    { line: [[0.19, 0.36], [0.5, 0.42], [0.86, 0.6]], width: 0.024, part: 'boat' },
    { line: [[0.68, 0.62], [0.53, 0.79], [0.46, 0.76], [0.46, 0.54]], width: 0.034, weight: 1.2, part: 'boat' },
    { line: [[0.26, 0.49], [0.24, 0.63], [0.32, 0.65], [0.36, 0.52]], width: 0.03, part: 'boat' },
    // The outboard motor.
    { line: [[0.17, 0.48], [0.15, 0.58], [0.05, 0.56], [0.06, 0.42], [0.17, 0.42]], width: 0.034, weight: 1.2, part: 'boat' },
    { line: [[0.1, 0.42], [0.09, 0.2]], width: 0.036, part: 'boat' },
    { line: [[0.62, 0.22], [0.76, 0.27], [0.86, 0.36]], width: 0.026, part: 'spray1' },
    { line: [[0.72, 0.18], [0.86, 0.22], [0.96, 0.3]], width: 0.026, part: 'spray2' },
    { line: wave(0.1, 0.02, 0.98), width: 0.034, part: 'sea' },
  ],
  motion: [
    { kind: 'bob', seconds: 1.6, y: 0.025, part: 'boat' },
    { kind: 'signal', parts: ['spray1', 'spray2'], seconds: 1, low: 0.3 },
    { kind: 'bob', seconds: 2.4, x: 0.02, part: 'sea' },
  ],
};
