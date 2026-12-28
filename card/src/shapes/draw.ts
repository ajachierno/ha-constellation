/** Outlines that several shapes share. */
import type { Piece, XY } from './shape';

/** The point at `degrees` round a circle, anticlockwise from the right. */
export function around([cx, cy]: XY, radius: number, degrees: number): XY {
  const angle = (degrees * Math.PI) / 180;
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
}

/** A closed box with rounded corners. */
export function rounded(left: number, bottom: number, right: number, top: number, radius: number): XY[] {
  const corners: [XY, number][] = [
    [[left + radius, bottom + radius], 180],
    [[right - radius, bottom + radius], 270],
    [[right - radius, top - radius], 0],
    [[left + radius, top - radius], 90],
  ];
  const line = corners.flatMap(([centre, from]) => [0, 30, 60, 90].map((turn) => around(centre, radius, from + turn)));
  return [...line, line[0]!];
}

/** A filled circle's edge. */
export const disc = (cx: number, cy: number, radius: number): XY[] =>
  Array.from({ length: 16 }, (_, i) => around([cx, cy], radius, i * 22.5));

/** The outline of a cloud with a flat base, `up` from its usual place. */
export function cloudOutline(up = 0): Piece[] {
  const width = 0.045;
  return [
    { arc: [0.27, 0.58 + up, 0.17, 100, 270], width },
    { arc: [0.47, 0.7 + up, 0.22, 165, 20], width },
    { arc: [0.72, 0.6 + up, 0.19, 98, -90], width },
    { line: [[0.27, 0.41 + up], [0.72, 0.41 + up]], width },
  ];
}

/** Two pieces, the second a mirror image of the first across the middle. */
export const mirrored = (line: readonly XY[], more: Omit<Piece, 'line' | 'arc' | 'fill'> = {}): Piece[] => [
  { ...more, line },
  { ...more, line: line.map(([x, y]): XY => [1 - x, y]) },
];
