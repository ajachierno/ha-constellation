import type { Shape, XY } from './shape';

/** Drawn nose up about the middle, then turned to climb to the right. */
const turned = ([x, y]: XY): XY => [0.54 + (x + y) * Math.SQRT1_2, 0.54 + (y - x) * Math.SQRT1_2];
const HALF: readonly XY[] = [
  [0, 0.56], [0.04, 0.52], [0.065, 0.42], [0.065, 0.17], [0.47, -0.08], [0.47, -0.17], [0.065, -0.05],
  [0.05, -0.32], [0.18, -0.42], [0.18, -0.49], [0, -0.44],
];

export const airplane: Shape = {
  id: 'airplane',
  label: 'Airplane',
  family: 'travel',
  keywords: ['airplane', 'airplanes', 'plane', 'planes', 'flight', 'flights', 'airport', 'airline'],
  weak: ['boarding', 'landing'],
  except: ['flights of stairs'],
  // From above.
  outline: [
    { line: HALF.map(turned), width: 0.042 },
    { line: HALF.map(([x, y]) => turned([-x, y])), width: 0.042 },
 ],
  motion: [
    { kind: 'shift', seconds: 4, x: 0.05, y: 0.05 },
    { kind: 'rock', seconds: 4.6, degrees: 5 },
 ],
};
