import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const [BOTTOM, TOP] = [0.11, 0.79];
const STEP = (TOP - BOTTOM) / 5;
/** What is in it, for light to run up as if it were charging. It stands for no level. */
const slices = [0, 1, 2, 3, 4].map((i) => {
  const [low, high] = [BOTTOM + i * STEP, BOTTOM + (i + 1) * STEP - 0.02];
  return { part: `slice${i + 1}`, fill: [[0.32, low], [0.32, high], [0.68, high], [0.68, low]] as const };
});

export const battery: Shape = {
  id: 'battery',
  label: 'Battery',
  family: 'tools',
  keywords: ['battery', 'batteries', 'charging', 'battery usage'],
  weak: ['charge', 'power', 'low'],
  except: ['in charge', 'free of charge'],
  outline: [
    { line: rounded(0.24, 0.03, 0.76, 0.87, 0.06), width: 0.045 },
    { line: [[0.4, 0.89], [0.4, 0.96], [0.6, 0.96], [0.6, 0.89]], width: 0.04 },
    ...slices.map(({ part, fill }): Piece => ({ fill, weight: 0.8, part })),
  ],
  motion: { kind: 'signal', parts: slices.map(({ part }) => part), seconds: 1.8, low: 0.4 },
};
