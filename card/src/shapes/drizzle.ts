import { cloudOutline } from './draw';
import type { Piece, Shape } from './shape';

/** A row of fine drops. */
const row = (y: number, xs: readonly number[], part: string): Piece[] =>
  xs.map((x) => ({ line: [[x, y], [x, y - 0.045]], width: 0.026, weight: 1.4, part }));

export const drizzle: Shape = {
  id: 'drizzle',
  label: 'Drizzle',
  family: 'weather',
  keywords: ['drizzle', 'drizzling', 'drizzly', 'light rain', 'light showers', 'spitting rain'],
  except: ['drizzle with', 'drizzle of', 'drizzle the', 'drizzle over', 'drizzle some', 'drizzle it', 'drizzle on', 'drizzle in', 'drizzle olive oil', 'drizzle honey'],
  outline: [
    ...cloudOutline(0.07),
    ...row(0.4, [0.22, 0.36, 0.5, 0.64, 0.78], 'row1'),
    ...row(0.28, [0.29, 0.43, 0.57, 0.71], 'row2'),
    ...row(0.16, [0.22, 0.36, 0.5, 0.64, 0.78], 'row3'),
  ],
  motion: { kind: 'fall', parts: ['row1', 'row2', 'row3'], seconds: 2.6, distance: 0.07 },
};
