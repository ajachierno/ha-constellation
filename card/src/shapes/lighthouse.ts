import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Half the tower's width at a height. */
const half = (y: number) => 0.155 - (y - 0.1) * 0.12;
const band = (from: number, to: number): Piece => {
  const corners: XY[] = [[0.5 - half(from), from], [0.5 + half(from), from], [0.5 + half(to), to], [0.5 - half(to), to]];
  return { fill: corners, weight: 0.8 };
};

export const lighthouse: Shape = {
  id: 'lighthouse',
  label: 'Lighthouse',
  family: 'travel',
  keywords: ['lighthouse', 'lighthouses', 'coast', 'coastline', 'shoreline'],
  except: ['coast is clear'],
  outline: [
    { line: [[0.5 - half(0.1), 0.1], [0.5 - half(0.64), 0.64]], width: 0.04 },
    { line: [[0.5 + half(0.1), 0.1], [0.5 + half(0.64), 0.64]], width: 0.04 },
    band(0.18, 0.31),
    band(0.43, 0.55),
    { line: [[0.36, 0.65], [0.64, 0.65]], width: 0.042 },
    { line: [[0.42, 0.65], [0.42, 0.81], [0.58, 0.81], [0.58, 0.65]], width: 0.03 },
    { line: [[0.37, 0.81], [0.5, 0.96], [0.63, 0.81], [0.37, 0.81]], width: 0.036 },
    { fill: disc(0.5, 0.73, 0.04), weight: 2 },
    // The beam, to each side.
    { line: [[0.34, 0.75], [0.03, 0.87]], width: 0.034, weight: 1.2, part: 'left' },
    { line: [[0.34, 0.71], [0.03, 0.59]], width: 0.034, weight: 1.2, part: 'left' },
    { line: [[0.66, 0.75], [0.97, 0.87]], width: 0.034, weight: 1.2, part: 'right' },
    { line: [[0.66, 0.71], [0.97, 0.59]], width: 0.034, weight: 1.2, part: 'right' },
    { line: [[0.1, 0.04], [0.2, 0.1], [0.8, 0.1], [0.9, 0.04]], width: 0.042 },
  ],
  motion: { kind: 'signal', parts: ['left', 'right'], seconds: 3, low: 0.08 },
};
