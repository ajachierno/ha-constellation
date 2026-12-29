import type { Piece, Shape, XY } from './shape';

const flag = (x: number, y: number, part: string): Piece[] => [
  { line: [[x, y], [x, y + 0.2]], width: 0.024 },
  { line: [[x, y + 0.2], [x + 0.11, y + 0.16], [x, y + 0.11]], width: 0.024, part },
];
/** A pillar of the outer wall, at `degrees` round the rim. */
const pillar = (degrees: number): Piece => {
  const angle = (degrees * Math.PI) / 180;
  const top: XY = [0.5 + 0.46 * Math.cos(angle), 0.56 + 0.2 * Math.sin(angle)];
  return { line: [top, [0.5 + 0.42 * Math.cos(angle), top[1] - 0.24]], width: 0.026 };
};

export const stadium: Shape = {
  id: 'stadium',
  label: 'Stadium',
  family: 'travel',
  keywords: ['stadium', 'stadiums', 'arena', 'ballpark', 'home game', 'home games', 'away game', 'kickoff', 'halftime', 'season tickets'],
  outline: [
    { arc: [0.5, 0.56, 0.46, 0, 360], ry: 0.2, width: 0.044 },
    // The field, with its halfway line.
    { arc: [0.5, 0.55, 0.27, 0, 360], ry: 0.095, width: 0.032 },
    { line: [[0.5, 0.645], [0.5, 0.455]], width: 0.022 },
    // The wall.
    { line: [[0.04, 0.56], [0.08, 0.32]], width: 0.044 },
    { line: [[0.96, 0.56], [0.92, 0.32]], width: 0.044 },
    { arc: [0.5, 0.32, 0.42, 180, 360], ry: 0.2, width: 0.044 },
    ...[212, 241, 270, 299, 328].map(pillar),
    ...flag(0.18, 0.7, 'flag1'),
    ...flag(0.5, 0.76, 'flag2'),
    ...flag(0.8, 0.71, 'flag3'),
  ],
  motion: [
    { kind: 'sway', seconds: 5, degrees: 18 },
    { kind: 'pulse', seconds: 2.6, amount: 0.03 },
  ],
};
