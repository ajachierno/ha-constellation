import type { Shape, XY } from './shape';

const curve = (a: XY, b: XY, c: XY, d: XY): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const [t, u] = [i / 12, 1 - i / 12];
    const mix = (k: 0 | 1) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
    return [mix(0), mix(1)];
  });

export const flame: Shape = {
  id: 'flame',
  label: 'Flame',
  family: 'home',
  keywords: ['fire', 'flame', 'flames', 'furnace', 'pilot light', 'gas stove', 'wildfire', 'wildfires'],
  weak: ['burning'],
  except: ['fire tv', 'fire up', 'fire off', 'fire stick', 'fire tablet', 'fire sale'],
  outline: [
    // Up the left side to a small lick, then to the tip and round again.
    { line: curve([0.5, 0.03], [0.26, 0.03], [0.12, 0.2], [0.14, 0.4]), width: 0.048 },
    { line: curve([0.14, 0.4], [0.15, 0.54], [0.23, 0.6], [0.23, 0.74]), width: 0.048 },
    { line: curve([0.23, 0.74], [0.31, 0.7], [0.36, 0.62], [0.37, 0.53]), width: 0.044 },
    { line: curve([0.37, 0.53], [0.46, 0.68], [0.48, 0.84], [0.42, 0.98]), width: 0.048 },
    { line: curve([0.42, 0.98], [0.66, 0.86], [0.88, 0.64], [0.87, 0.38]), width: 0.048 },
    { line: curve([0.87, 0.38], [0.86, 0.18], [0.72, 0.03], [0.5, 0.03]), width: 0.048 },
    // The heart of it.
    { line: curve([0.51, 0.11], [0.3, 0.11], [0.3, 0.32], [0.53, 0.5]), width: 0.034, part: 'heart' },
    { line: curve([0.53, 0.5], [0.54, 0.38], [0.69, 0.36], [0.69, 0.25]), width: 0.034, part: 'heart' },
    { line: curve([0.69, 0.25], [0.69, 0.16], [0.61, 0.11], [0.51, 0.11]), width: 0.034, part: 'heart' },
 ],
  motion: [
    { kind: 'pulse', part: 'heart', centre: [0.51, 0.11], seconds: 1.1, amount: 0.12 },
    { kind: 'rock', seconds: 2.3, degrees: 4 },
    { kind: 'flash', seconds: 1.7, low: 0.65 },
 ],
};
