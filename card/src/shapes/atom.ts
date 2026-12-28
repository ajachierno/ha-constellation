import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
/** The point at `degrees` round a long orbit that is itself turned by `tilt`. */
const orbit = (tilt: number, degrees: number): XY => {
  const [a, t] = [(degrees * Math.PI) / 180, (tilt * Math.PI) / 180];
  const [x, y] = [0.45 * Math.cos(a), 0.17 * Math.sin(a)];
  return [MIDDLE[0] + x * Math.cos(t) - y * Math.sin(t), MIDDLE[1] + x * Math.sin(t) + y * Math.cos(t)];
};
const orbits = ([[270, 0], [30, 0], [150, 0]] as const).flatMap(([tilt, electron]): Piece[] => [
  { line: Array.from({ length: 61 }, (_, i) => orbit(tilt, i * 6)), width: 0.032, part: 'orbits' },
  { fill: disc(...orbit(tilt, electron), 0.042), weight: 1.8, part: 'orbits' },
]);

export const atom: Shape = {
  id: 'atom',
  label: 'Atom',
  family: 'data',
  keywords: ['atom', 'atoms', 'nuclear', 'physics', 'molecule', 'molecules', 'electrons', 'quantum'],
  outline: [...orbits, { fill: disc(...MIDDLE, 0.07), weight: 1.8 }],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { orbits: 9 } },
};
