import { glide, type Act, type Marks } from './marks';
import type { Piece, Shape } from './shape';

/** The way it flies, from its place in the middle: down across, then up and out at the right. */
const ACROSS: Marks = [[0.7, -0.28], [1.5, -0.1], [2.2, 0.17], [2.9, 0.6], [3.6, 1.15]];
const UP: Marks = [[0.7, 0.16], [1.7, -0.17], [2.2, -0.12], [2.9, 0.14], [3.6, 0.6]];
const SIZE: Marks = [[0.7, 0.8], [2, 0.7], [3.6, 0.3]];

/** Dashes along the way, each lit as the plane has gone by. */
const DASHES = Array.from({ length: 9 }, (_, i) => {
  const at = 0.95 + i * 0.18;
  const spot = (t: number) => [0.5 + glide(ACROSS)(t), 0.5 + glide(UP)(t)] as const;
  const act: Act = { glow: [[at + 0.25, 0], [at + 0.6, 0.85], [at + 1.6, 0.6], [5, 0.15]] };
  return { part: `dash${i + 1}`, line: [spot(at), spot(at + 0.09)] as const, act };
});

const plane: Act = {
  x: ACROSS,
  y: UP,
  turn: [[0.7, 0], [1.2, -32], [1.8, -8], [2.5, 22], [3.6, 18]],
  wide: SIZE,
  high: SIZE,
  glow: [[3, 1], [3.6, 0]],
};

export const paperPlane: Shape = {
  id: 'paper-plane',
  label: 'Paper plane',
  family: 'mail',
  keywords: [
    ...['emailed', 'texted', 'posted', 'submitted', 'email sent', 'text sent', 'message sent', 'message is sent', 'message was sent'],
    ...['sent a message', 'sent the message', 'sent your message', 'sent the email', 'sent a text'],
  ],
  // A device sends alerts all day, and a vacuum is sent home.
  weak: ['send', 'sent', 'sending', 'reply'],
  except: ['keep you posted', 'keep me posted'],
  outline: [
    // Seen from the side: the far wing, the fold underneath and the near wing.
    { line: [[0.95, 0.56], [0.04, 0.88], [0.3, 0.52], [0.95, 0.56]], width: 0.035, part: 'plane' },
    { line: [[0.95, 0.56], [0.36, 0.44], [0.4, 0.16], [0.53, 0.35], [0.95, 0.56]], width: 0.035, part: 'plane' },
    { fill: [[0.95, 0.56], [0.04, 0.88], [0.3, 0.52]], weight: 0.12, part: 'plane' },
    ...DASHES.map(({ line, part }): Piece => ({ line, width: 0.02, weight: 3, part })),
  ],
  motion: {
    kind: 'acts',
    seconds: 5,
    once: true,
    acts: { plane, ...Object.fromEntries(DASHES.map(({ part, act }) => [part, act])) },
  },
  scene: { seconds: 4, once: true },
};
