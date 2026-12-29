import type { Shape, XY } from './shape';

const MID = 0.4;
/** Half the tower's width at a height: narrowest two thirds of the way up. */
const half = (y: number) => Math.sqrt(0.17 ** 2 + ((y - 0.44) * 0.6) ** 2);
const side = (way: 1 | -1): XY[] => Array.from({ length: 15 }, (_, i): XY => {
  const y = 0.06 + (i / 14) * 0.54;
  return [MID + way * half(y), y];
});

export const nuclear: Shape = {
  id: 'nuclear',
  label: 'Nuclear plant',
  family: 'travel',
  keywords: ['nuclear', 'nuclear power', 'nuclear plant', 'nuclear power plant', 'nuclear energy', 'nuclear reactor', 'reactor', 'reactors', 'cooling tower', 'cooling towers', 'uranium'],
  outline: [
    // The cooling tower.
    { line: side(-1), width: 0.044 },
    { line: side(1), width: 0.044 },
    { arc: [MID, 0.6, half(0.6), 0, 360], ry: 0.04, width: 0.034 },
    { arc: [MID, 0.17, half(0.17), 200, 340], ry: 0.03, width: 0.024 },
    // The steam.
    { arc: [0.33, 0.765, 0.085, 100, 270], width: 0.036, part: 'steam' },
    { arc: [0.45, 0.84, 0.13, 20, 170], width: 0.036, part: 'steam' },
    { arc: [0.63, 0.79, 0.11, -90, 100], width: 0.036, part: 'steam' },
    { line: [[0.63, 0.68], [0.33, 0.68]], width: 0.036, part: 'steam' },
    // The reactor beside it.
    { line: [[0.7, 0.06], [0.7, 0.27]], width: 0.038 },
    { arc: [0.81, 0.27, 0.11, 0, 180], width: 0.038 },
    { line: [[0.92, 0.27], [0.92, 0.06]], width: 0.038 },
    { line: [[0.7, 0.27], [0.92, 0.27]], width: 0.026 },
    { line: [[0.04, 0.06], [0.97, 0.06]], width: 0.042 },
  ],
  motion: { kind: 'bob', part: 'steam', seconds: 3.6, x: 0.02, y: 0.02 },
};
