import type { Shape, XY } from './shape';

const curve = (a: XY, b: XY, c: XY, d: XY): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const [t, u] = [i / 12, 1 - i / 12];
    const mix = (k: 0 | 1) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
    return [mix(0), mix(1)];
  });
const other = (line: readonly XY[]): XY[] => line.map(([x, y]) => [1 - x, y]);

/** The log on top, from low on the left to high on the right, and the ends of the one it hides. */
const log: XY[] = [[0.08, 0.03], [0.94, 0.21], [0.92, 0.32], [0.06, 0.14], [0.08, 0.03]];
const under: XY[] = [[0.227, 0.175], [0.06, 0.21], [0.08, 0.32], [0.5, 0.232]];
const beyond: XY[] = [[0.5, 0.118], [0.92, 0.03], [0.94, 0.14], [0.773, 0.175]];

export const campfire: Shape = {
  id: 'campfire',
  label: 'Campfire',
  family: 'home',
  keywords: ['campfire', 'campfires', 'bonfire', 'fire pit', 'firewood', 'marshmallows', 'smores'],
  outline: [
    { line: log, width: 0.038 },
    { line: under, width: 0.038 },
    { line: beyond, width: 0.038 },
    // The fire, a tall tongue between two lower ones.
    { line: curve([0.32, 0.36], [0.16, 0.46], [0.22, 0.6], [0.25, 0.72]), width: 0.044, part: 'fire' },
    { line: curve([0.25, 0.72], [0.33, 0.68], [0.36, 0.64], [0.37, 0.58]), width: 0.04, part: 'fire' },
    { line: curve([0.37, 0.58], [0.4, 0.72], [0.5, 0.82], [0.48, 0.98]), width: 0.044, part: 'fire' },
    { line: curve([0.48, 0.98], [0.6, 0.88], [0.65, 0.74], [0.63, 0.6]), width: 0.044, part: 'fire' },
    { line: other(curve([0.25, 0.74], [0.33, 0.7], [0.36, 0.66], [0.37, 0.6])), width: 0.04, part: 'fire' },
    { line: other(curve([0.32, 0.36], [0.16, 0.46], [0.22, 0.62], [0.25, 0.74])), width: 0.044, part: 'fire' },
    { line: curve([0.44, 0.36], [0.36, 0.46], [0.48, 0.52], [0.5, 0.64]), width: 0.03, part: 'heart' },
    { line: curve([0.5, 0.64], [0.6, 0.54], [0.64, 0.44], [0.56, 0.36]), width: 0.03, part: 'heart' },
  ],
  motion: [
    { kind: 'pulse', part: 'fire', centre: [0.5, 0.36], seconds: 1.3, amount: 0.04 },
    { kind: 'pulse', part: 'heart', centre: [0.5, 0.36], seconds: 0.9, amount: 0.12 },
  ],
};
