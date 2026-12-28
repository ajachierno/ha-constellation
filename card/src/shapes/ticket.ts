import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = 18;
/** A place on the ticket, from its middle, once it is tilted. */
const at = (x: number, y: number): XY => around([0.5, 0.5], Math.hypot(x, y), (Math.atan2(y, x) * 180) / Math.PI + TILT);
const [WIDE, HIGH, BITE] = [0.43, 0.235, 0.075];
/** The half circle cut from one end. */
const bite = (x: number, from: number): XY[] =>
  Array.from({ length: 9 }, (_, i) => {
    const [dx, dy] = around([0, 0], BITE, from + i * 22.5);
    return at(x + dx, dy);
  });
const TEAR = 0.17;
const star = Array.from({ length: 11 }, (_, i) => {
  const [dx, dy] = around([0, 0], i % 2 ? 0.055 : 0.13, 90 + i * 36);
  return at(-0.12 + dx, dy - 0.005);
});

export const ticket: Shape = {
  id: 'ticket',
  label: 'Ticket',
  family: 'travel',
  keywords: ['ticket', 'tickets', 'concert', 'concerts', 'movie tickets', 'concert tickets', 'raffle', 'lottery ticket', 'box office'],
  except: ['support ticket'],
  outline: [
    {
      line: [
        at(-WIDE, HIGH), at(WIDE, HIGH), ...bite(WIDE, 90), at(WIDE, -HIGH),
        at(-WIDE, -HIGH), ...bite(-WIDE, -90), at(-WIDE, HIGH),
     ],
      width: 0.045,
      weight: 1.3,
    },
    // Where the stub tears off.
    ...[0.15, 0.05, -0.05, -0.15].map((y): Piece => ({ line: [at(TEAR, y + 0.025), at(TEAR, y - 0.025)], width: 0.028 })),
    { line: star, width: 0.03 },
 ],
  motion: { kind: 'rock', seconds: 3, degrees: 8 },
};
