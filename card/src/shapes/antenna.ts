import { disc, mirrored } from './draw';
import type { Piece, Shape } from './shape';

const waves = [0.17, 0.29, 0.41].flatMap((radius, i): Piece[] => [
  { arc: [0.5, 0.7, radius, -38, 38], width: 0.04, part: `arc${i + 1}` },
  { arc: [0.5, 0.7, radius, 142, 218], width: 0.04, part: `arc${i + 1}` },
]);

export const antenna: Shape = {
  id: 'antenna',
  label: 'Antenna',
  family: 'tools',
  keywords: ['antenna', 'antennas', 'cell tower', 'cell service', 'radio tower', 'broadcast', 'signal strength'],
  weak: ['signal'],
  outline: [
    { fill: disc(0.5, 0.7, 0.055), weight: 1.5 },
    ...mirrored([[0.49, 0.63], [0.27, 0.04]], { width: 0.042 }),
    // The lattice.
    { line: [[0.42, 0.44], [0.58, 0.44]], width: 0.03 },
    { line: [[0.35, 0.25], [0.65, 0.25]], width: 0.03 },
    { line: [[0.42, 0.44], [0.65, 0.25], [0.27, 0.04]], width: 0.024 },
    ...waves,
 ],
  motion: { kind: 'signal', parts: ['arc1', 'arc2', 'arc3'], seconds: 2.4, low: 0.12 },
};
