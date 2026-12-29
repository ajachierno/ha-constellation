import type { Piece, Shape } from './shape';

type Ball = readonly [x: number, y: number, radius: number];
const BALLS: readonly Ball[] = [
  [0.35, 0.44, 0.125],
  [0.66, 0.59, 0.125],
  [0.12, 0.6, 0.075],
  [0.2, 0.17, 0.075],
  [0.49, 0.17, 0.075],
  [0.58, 0.88, 0.075],
  [0.89, 0.8, 0.075],
  [0.89, 0.42, 0.075],
];
/** The bond between two balls, from the edge of one to the edge of the other, `off` to one side. */
const bond = (from: number, to: number, off = 0): Piece => {
  const [[ax, ay, ar], [bx, by, br]] = [BALLS[from]!, BALLS[to]!];
  const long = Math.hypot(bx - ax, by - ay);
  const [dx, dy] = [(bx - ax) / long, (by - ay) / long];
  return {
    line: [[ax + dx * ar - dy * off, ay + dy * ar + dx * off], [bx - dx * br - dy * off, by - dy * br + dx * off]],
    width: off ? 0.026 : 0.036,
  };
};

export const molecule: Shape = {
  id: 'molecule',
  label: 'Molecule',
  family: 'data',
  keywords: ['molecules', 'molecule', 'molecular', 'chemical bond', 'chemical bonds', 'chemical formula', 'chemical compound', 'chemical compounds', 'polymer', 'polymers', 'amino acids'],
  outline: [
    ...BALLS.map(([x, y, r]): Piece => ({ arc: [x, y, r, 0, 360], width: r > 0.1 ? 0.044 : 0.036 })),
    bond(0, 1, 0.035),
    bond(0, 1, -0.035),
    bond(0, 2),
    bond(0, 3),
    bond(0, 4),
    bond(1, 5),
    bond(1, 6),
    bond(1, 7),
  ],
  motion: [
    { kind: 'sway', seconds: 5, degrees: 28 },
    { kind: 'rock', seconds: 7, degrees: 8 },
  ],
};
