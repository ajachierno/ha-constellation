import { disc } from './draw';
import type { Act } from './marks';
import type { Piece, Shape } from './shape';

const LOOP = 6;
/** What floats out: where each ends up beside and above the box, and when it goes. */
const SPARKS = ([[0.72, 0.3, 0.42], [0.58, 0.38, 0.22], [0.66, 0.2, 0.66], [0.3, -0.36, 0.2], [0.76, 0.32, 0.62], [0.62, 0.42, 0.44]] as const).map(
  ([x, side, up], i) => {
    const from = 1.4 + i * 0.22;
    const act: Act = {
      x: [[from, 0], [from + 2.2, side], [LOOP, 0]],
      y: [[from, 0], [from + 2.2, up], [LOOP, 0]],
      glow: [[0, 0], [from, 0], [from + 0.4, 1], [from + 1.4, 0.9], [from + 2.2, 0], [LOOP, 0]],
    };
    return { part: `spark${i + 1}`, x, act };
  },
);

export const gift: Shape = {
  id: 'gift',
  label: 'Gift',
  family: 'good news',
  keywords: ['birthday', 'present', 'gift', 'christmas', 'holiday'],
  weak: ['surprise'],
  except: [
    ...['at present', 'present day', 'present time', 'be present', 'the present'],
    // Someone is there, which a sensor tells.
    ...['is present', 'are present', 'was present', 'were present', 'present in'],
    'holiday mode',
  ],
  outline: [
    { line: [[0.14, 0.4], [0.14, 0.03], [0.86, 0.03], [0.86, 0.4], [0.14, 0.4]], width: 0.035 },
    { line: [[0.44, 0.4], [0.44, 0.04]], width: 0.018 },
    { line: [[0.56, 0.4], [0.56, 0.04]], width: 0.018 },
    // The lid, the ribbon over it and the bow.
    { line: [[0.09, 0.45], [0.09, 0.57], [0.91, 0.57], [0.91, 0.45], [0.09, 0.45]], width: 0.03, part: 'lid' },
    { line: [[0.44, 0.46], [0.44, 0.56]], width: 0.016, part: 'lid' },
    { line: [[0.56, 0.46], [0.56, 0.56]], width: 0.016, part: 'lid' },
    { line: [[0.5, 0.59], [0.38, 0.74], [0.26, 0.73], [0.27, 0.63], [0.5, 0.59]], width: 0.026, part: 'lid' },
    { line: [[0.5, 0.59], [0.62, 0.74], [0.74, 0.73], [0.73, 0.63], [0.5, 0.59]], width: 0.026, part: 'lid' },
    ...SPARKS.map(({ x, part }): Piece => ({ fill: disc(x, 0.34, 0.034), weight: 4, part })),
  ],
  motion: {
    kind: 'acts',
    seconds: LOOP,
    acts: {
      lid: {
        y: [[0.9, 0], [1.9, 0.12], [4.3, 0.12], [5.4, 0]],
        turn: [[0.9, 0], [1.9, 20], [4.3, 20], [5.4, 0]],
        pivot: [0.09, 0.45],
      },
      ...Object.fromEntries(SPARKS.map(({ part, act }) => [part, act])),
    },
  },
  scene: { seconds: 5 },
};
