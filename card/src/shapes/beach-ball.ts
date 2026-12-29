import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const POLE: XY = [0.4, 0.62];
const RADIUS = 0.45;
/** A seam from the cap to the edge of the ball, curved as if round it. */
const seam = (turn: number): XY[] => {
  const from = around(POLE, 0.07, turn);
  const to = around(MIDDLE, RADIUS, turn);
  const pull = around([(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], 0.09, turn + 90);
  return Array.from({ length: 13 }, (_, i): XY => {
    const [t, u] = [i / 12, 1 - i / 12];
    return [u * u * from[0] + 2 * u * t * pull[0] + t * t * to[0], u * u * from[1] + 2 * u * t * pull[1] + t * t * to[1]];
  });
};
/** One panel in a colour. */
const panel = (turn: number): Piece => ({
  fill: [...seam(turn), ...[15, 30, 45].map((more) => around(MIDDLE, RADIUS, turn + more)), ...seam(turn + 60).reverse()],
  weight: 0.35,
});

export const beachBall: Shape = {
  id: 'beach-ball',
  label: 'Beach ball',
  family: 'good news',
  keywords: ['beach ball', 'beach balls', 'beachball', 'beach toys', 'pool party', 'pool parties', 'pool toys'],
  outline: [
    { arc: [...MIDDLE, RADIUS, 0, 360], width: 0.046 },
    { arc: [...POLE, 0.07, 0, 360], width: 0.032 },
    ...[20, 80, 140, 200, 260, 320].map((turn): Piece => ({ line: seam(turn), width: 0.034 })),
    panel(20),
    panel(140),
    panel(260),
  ],
  motion: [
    { kind: 'bob', seconds: 2.4, y: 0.025 },
    { kind: 'rock', seconds: 3.6, degrees: 16 },
  ],
};
