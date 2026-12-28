import type { Piece, Shape, XY } from './shape';

const TURN = Math.SQRT1_2;
/** Drawn level about the middle, then turned to run up to the right. */
const lean = (points: readonly XY[]): XY[] => points.map(([x, y]): XY => [0.5 + (x - y) * TURN, 0.5 + (x + y) * TURN]);
const [LONG, HIGH] = [0.54, 0.13];
const marks = Array.from({ length: 11 }, (_, i): Piece => {
  const x = -0.45 + i * 0.09;
  return { line: lean([[x, HIGH], [x, HIGH - (i % 2 ? 0.14 : 0.08)]]), width: 0.024 };
});

export const ruler: Shape = {
  id: 'ruler',
  label: 'Ruler',
  family: 'tools',
  keywords: ['ruler', 'rulers', 'inches', 'centimeters', 'centimetres', 'millimeters', 'millimetres', 'how long is it'],
  weak: ['length', 'inch'],
  except: ['inches of snow', 'inches of rain'],
  outline: [
    { line: lean([[-LONG, -HIGH], [LONG, -HIGH], [LONG, HIGH], [-LONG, HIGH], [-LONG, -HIGH]]), width: 0.042 },
    ...marks,
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 12 },
};
