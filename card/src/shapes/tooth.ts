import type { Shape, XY } from './shape';

/** From the dip in the crown anticlockwise, down one root and up the other. */
const CORNERS: readonly XY[] = [
  [0.5, 0.85], [0.33, 0.93], [0.16, 0.85], [0.11, 0.66], [0.18, 0.46], [0.23, 0.24], [0.31, 0.06], [0.39, 0.2],
  [0.5, 0.4], [0.61, 0.2], [0.69, 0.06], [0.77, 0.24], [0.82, 0.46], [0.89, 0.66], [0.84, 0.85], [0.67, 0.93],
];
/** A smooth closed curve through every corner. */
const smooth = (points: readonly XY[]): XY[] => {
  const n = points.length;
  const line = points.flatMap((p1, i) => {
    const [p0, p2, p3] = [points[(i + n - 1) % n]!, points[(i + 1) % n]!, points[(i + 2) % n]!];
    const mix = (axis: 0 | 1, t: number) =>
      0.5 * (2 * p1[axis] + (p2[axis] - p0[axis]) * t + (2 * p0[axis] - 5 * p1[axis] + 4 * p2[axis] - p3[axis]) * t ** 2 + (3 * p1[axis] - p0[axis] - 3 * p2[axis] + p3[axis]) * t ** 3);
    return [0, 0.25, 0.5, 0.75].map((t): XY => [mix(0, t), mix(1, t)]);
  });
  return [...line, line[0]!];
};

export const tooth: Shape = {
  id: 'tooth',
  label: 'Tooth',
  family: 'home',
  keywords: ['tooth', 'teeth', 'dentist', 'dental', 'orthodontist', 'toothache'],
  outline: [
    { line: smooth(CORNERS), width: 0.048 },
    // The light on the enamel.
    { arc: [0.36, 0.68, 0.13, 95, 185], width: 0.032 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
