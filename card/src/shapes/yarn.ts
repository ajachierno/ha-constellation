import type { Piece, Shape, XY } from './shape';

const BALL: XY = [0.45, 0.39];
const RADIUS = 0.33;
/** A strand across the ball from one angle on its edge to another, bent by `bend`. */
const strand = (from: number, to: number, bend: number): Piece => {
  const at = (turn: number): XY => [BALL[0] + RADIUS * Math.cos((turn * Math.PI) / 180), BALL[1] + RADIUS * Math.sin((turn * Math.PI) / 180)];
  const [a, c] = [at(from), at(to)];
  const long = Math.hypot(c[0] - a[0], c[1] - a[1]);
  const pull: XY = [(a[0] + c[0]) / 2 - ((c[1] - a[1]) / long) * bend, (a[1] + c[1]) / 2 + ((c[0] - a[0]) / long) * bend];
  return {
    line: Array.from({ length: 13 }, (_, i): XY => {
      const [t, u] = [i / 12, 1 - i / 12];
      return [u * u * a[0] + 2 * u * t * pull[0] + t * t * c[0], u * u * a[1] + 2 * u * t * pull[1] + t * t * c[1]];
    }),
    width: 0.026,
  };
};

export const yarn: Shape = {
  id: 'yarn',
  label: 'Ball of yarn',
  family: 'home',
  keywords: ['yarn', 'ball of yarn', 'ball of wool', 'knitting', 'knitting needles', 'knit', 'crochet', 'crocheting'],
  except: ['spin a yarn', 'spinning a yarn', 'close knit', 'tight knit'],
  outline: [
    { arc: [...BALL, RADIUS, 0, 360], width: 0.046 },
    // Strands wound three ways.
    strand(130, 350, 0.1),
    strand(145, 335, 0.08),
    strand(160, 320, 0.06),
    strand(110, 15, 0.02),
    strand(95, 35, 0.02),
    strand(185, 290, -0.02),
    strand(205, 270, -0.02),
    // The needles, stuck in from above.
    { line: [[0.33, 0.7], [0.17, 0.93]], width: 0.036 },
    { arc: [0.155, 0.95, 0.025, 0, 360], width: 0.03 },
    { line: [[0.6, 0.69], [0.8, 0.93]], width: 0.036 },
    { arc: [0.815, 0.95, 0.025, 0, 360], width: 0.03 },
    // The loose end.
    { line: [[0.47, 0.06], [0.62, 0.045], [0.74, 0.045], [0.84, 0.065], [0.91, 0.11], [0.94, 0.18], [0.92, 0.25], [0.86, 0.29]], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 9 },
};
