import type { Piece, Shape, XY } from './shape';

const BALL = 0.27;
const TILT = (20 * Math.PI) / 180;
/** A point on the ring, whose far side is from 0 to 180 degrees. */
function ring(half: number, degrees: number): XY {
  const angle = (degrees * Math.PI) / 180;
  const [x, y] = [half * Math.cos(angle), half * 0.3 * Math.sin(angle)];
  return [0.5 + x * Math.cos(TILT) - y * Math.sin(TILT), 0.5 + x * Math.sin(TILT) + y * Math.cos(TILT)];
}
/** The ring from where it comes out from behind the ball, round the front, to where it goes in again. */
const loop = (half: number, width: number): Piece => {
  const hidden = (degrees: number) => {
    const [x, y] = ring(half, degrees);
    return Math.hypot(x - 0.5, y - 0.5) < BALL + 0.02;
  };
  const steps = Array.from({ length: 121 }, (_, i) => 90 + i * 3).filter((a) => a % 360 > 180 || !hidden(a));
  return { line: steps.map((a) => ring(half, a)), width };
};

export const planet: Shape = {
  id: 'planet',
  label: 'Planet',
  family: 'data',
  keywords: ['planet', 'planets', 'saturn', 'jupiter', 'solar system', 'outer space', 'astronomy', 'venus'],
  outline: [
    { arc: [0.5, 0.5, BALL, 0, 360], width: 0.046 },
    loop(0.49, 0.042),
    // Two stars.
    ...([[0.16, 0.82, 0.07], [0.84, 0.16, 0.06]] as const).flatMap(([x, y, r]): Piece[] => [
      { line: [[x - r, y], [x + r, y]], width: 0.024 },
      { line: [[x, y - r], [x, y + r]], width: 0.024 },
    ]),
  ],
  motion: { kind: 'rock', seconds: 5, degrees: 10 },
};
