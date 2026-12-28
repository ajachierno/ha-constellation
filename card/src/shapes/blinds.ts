import { disc } from './draw';
import type { Act } from './marks';
import type { Piece, Shape } from './shape';

const LOOP = 4.6;
const TOP = 0.78;
/** The slats from the top down. They gather under the rail as they are drawn up. */
const slats = Array.from({ length: 7 }, (_, i) => {
  const y = TOP - i * 0.095;
  const up = i * 0.075;
  const act: Act = { y: [[0.4, 0], [1.8, up], [2.7, up], [4.2, 0]] };
  return { part: `slat${i + 1}`, y, act };
});

export const blinds: Shape = {
  id: 'blinds',
  label: 'Blinds',
  family: 'home',
  keywords: ['blinds', 'shades', 'curtains'],
  except: ['shades of'],
  outline: [
    { line: [[0.05, 0.9], [0.95, 0.9]], width: 0.09, weight: 1.4 },
    { line: [[0.1, 0.85], [0.1, 0.09]], width: 0.025 },
    { line: [[0.9, 0.85], [0.9, 0.09]], width: 0.025 },
    { line: [[0.03, 0.06], [0.97, 0.06]], width: 0.05 },
    // Each a thin box, seen a little from below.
    ...slats.map(({ part, y }): Piece => ({ line: [[0.17, y - 0.02], [0.19, y + 0.025], [0.76, y + 0.025], [0.74, y - 0.02], [0.17, y - 0.02]], width: 0.016, part })),
    // The cord.
    { line: [[0.83, 0.86], [0.83, 0.36]], width: 0.014 },
    { fill: disc(0.83, 0.33, 0.032), weight: 2.2 },
  ],
  motion: { kind: 'acts', seconds: LOOP, acts: Object.fromEntries(slats.map(({ part, act }) => [part, act])) },
};
