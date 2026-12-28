import type { Piece, Shape, XY } from './shape';

/** Someone `high` tall with their feet at the bottom, in a skirt or in trousers. */
function someone(x: number, high: number, skirt: boolean, part: string): Piece[] {
  const at = (points: readonly XY[]): XY[] => points.map(([px, py]) => [x + px * high, 0.05 + py * high]);
  const body: readonly XY[] = skirt
    ? [[-0.08, 0.72], [0.08, 0.72], [0.2, 0.28], [0.08, 0.28], [0.08, 0], [-0.08, 0], [-0.08, 0.28], [-0.2, 0.28], [-0.08, 0.72]]
    : [[-0.15, 0.72], [0.15, 0.72], [0.17, 0.4], [0.1, 0.36], [0.1, 0], [0, 0], [0, 0.3], [0, 0], [-0.1, 0], [-0.1, 0.36], [-0.17, 0.4], [-0.15, 0.72]];
  return [
    { arc: [x, 0.05 + 0.88 * high, 0.1 * high, 0, 360], width: 0.036, part },
    { line: at(body), width: 0.036, part },
  ];
}

export const family: Shape = {
  id: 'family',
  label: 'Family',
  family: 'home',
  keywords: ['the family', 'your family', 'whole family', 'family members', 'family dinner', 'family time', 'everyone is home', 'the kids', 'your kids', 'your parents'],
  outline: [
    ...someone(0.19, 0.92, false, 'dad'),
    ...someone(0.8, 0.88, true, 'mum'),
    ...someone(0.5, 0.54, false, 'child'),
  ],
  motion: { kind: 'bob', part: 'child', seconds: 1.4, y: 0.03 },
};
