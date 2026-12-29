import type { Piece, Shape } from './shape';

/** The sock's top edge, lower edge and half depth of its rings, a share `t` of the way along. */
const ring = (t: number): Piece => {
  const x = 0.29 + 0.63 * t;
  const middle = 0.73 - 0.13 * t * t;
  const half = 0.18 - 0.1 * t;
  return { arc: [x, middle, 0.045 - 0.02 * t, t ? 90 : 0, t ? -90 : 360], ry: half, width: t ? 0.032 : 0.036, part: 'sock' };
};
const edge = (side: 1 | -1): Piece => ({
  line: Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return [0.29 + 0.63 * t, 0.73 - 0.13 * t * t + side * (0.18 - 0.1 * t)] as const;
  }),
  width: 0.042,
  part: 'sock',
});

export const windSock: Shape = {
  id: 'wind-sock',
  label: 'Wind sock',
  family: 'weather',
  keywords: ['wind sock', 'wind socks', 'windsock', 'windsocks', 'wind direction', 'crosswind', 'crosswinds'],
  outline: [
    { line: [[0.1, 0.04], [0.1, 0.95]], width: 0.05 },
    { line: [[0.03, 0.04], [0.19, 0.04]], width: 0.04 },
    { line: [[0.1, 0.86], [0.28, 0.91]], width: 0.026, part: 'sock' },
    { line: [[0.1, 0.62], [0.28, 0.55]], width: 0.026, part: 'sock' },
    edge(1),
    edge(-1),
    ...[0, 0.25, 0.5, 0.75, 1].map(ring),
  ],
  motion: { kind: 'bob', part: 'sock', seconds: 2.2, y: 0.02 },
};
