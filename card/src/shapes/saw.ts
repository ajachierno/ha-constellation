import type { Shape, XY } from './shape';

const TEETH = 9;
const [HEEL, TOE]: [XY, XY] = [[0.3, 0.3], [0.97, 0.46]];
/** From the heel to the toe, a point down and a notch up for each tooth. */
const teeth = Array.from({ length: TEETH }, (_, i): XY[] => {
  const at = (share: number, up: number): XY => [HEEL[0] + (TOE[0] - HEEL[0]) * share, HEEL[1] + (TOE[1] - HEEL[1]) * share + up];
  return [at(i / TEETH, 0), at((i + 0.5) / TEETH, -0.07)];
}).flat();

export const saw: Shape = {
  id: 'saw',
  label: 'Hand saw',
  family: 'tools',
  // By itself "saw" is nearly always the past of "see".
  keywords: ['hand saw', 'handsaw', 'table saw', 'circular saw', 'chainsaw', 'chain saw', 'sawdust', 'woodworking', 'lumber'],
  outline: [
    { line: [[0.3, 0.7], [0.97, 0.6], TOE], width: 0.04 },
    { line: [...teeth, TOE], width: 0.03 },
    { line: [[0.3, 0.74], [0.3, 0.3], [0.32, 0.22], [0.24, 0.24], [0.14, 0.2], [0.05, 0.24], [0.09, 0.34], [0.07, 0.48], [0.03, 0.62], [0.05, 0.74], [0.14, 0.79], [0.3, 0.74]], width: 0.05 },
    { line: [[0.2, 0.66], [0.21, 0.36], [0.17, 0.33], [0.15, 0.36], [0.15, 0.5], [0.12, 0.62], [0.15, 0.67], [0.2, 0.66]], width: 0.03 },
  ],
  motion: { kind: 'bob', seconds: 1.8, x: 0.06, y: 0.012 },
};
