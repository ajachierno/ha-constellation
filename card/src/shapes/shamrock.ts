import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.55];
/** A heart with its point in the middle, leaning over by `turn` degrees. */
const leaf = (turn: number): Piece => {
  const lean = (turn * Math.PI) / 180;
  return {
    line: Array.from({ length: 41 }, (_, i): XY => {
      const t = (i / 40) * Math.PI * 2 + Math.PI;
      const across = 16 * Math.sin(t) ** 3 * 0.0125;
      const out = 0.03 + (17 + 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.0125;
      return [MIDDLE[0] + across * Math.cos(lean) + out * Math.sin(lean), MIDDLE[1] - across * Math.sin(lean) + out * Math.cos(lean)];
    }),
    width: 0.05,
  };
};

export const shamrock: Shape = {
  id: 'shamrock',
  label: 'Shamrock',
  family: 'good news',
  keywords: ['shamrock', 'shamrocks', 'clover', 'four leaf clover', "st. patrick's day", "saint patrick's day", 'good luck', 'lucky'],
  outline: [
    leaf(0),
    leaf(120),
    leaf(-120),
    { line: [MIDDLE, [0.51, 0.35], [0.54, 0.2], [0.62, 0.05]], width: 0.05 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 11 },
};
