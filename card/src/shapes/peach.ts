import { mirrored } from './draw';
import type { Shape } from './shape';

export const peach: Shape = {
  id: 'peach',
  label: 'Peach',
  family: 'home',
  keywords: ['peach', 'peaches', 'peach cobbler', 'peach pie', 'nectarine', 'nectarines', 'apricot', 'apricots'],
  except: ['princess peach'],
  outline: [
    ...mirrored(
      [[0.5, 0.71], [0.57, 0.76], [0.67, 0.78], [0.78, 0.74], [0.87, 0.65], [0.91, 0.52], [0.89, 0.38], [0.82, 0.25], [0.71, 0.14], [0.59, 0.075], [0.5, 0.03]],
      { width: 0.045 },
    ),
    // The crease down one side.
    { line: [[0.5, 0.71], [0.56, 0.62], [0.59, 0.5], [0.58, 0.37], [0.53, 0.25]], width: 0.034 },
    { line: [[0.5, 0.71], [0.5, 0.82]], width: 0.036 },
    { line: [[0.5, 0.82], [0.58, 0.92], [0.7, 0.96], [0.86, 0.93], [0.77, 0.84], [0.65, 0.8], [0.5, 0.82]], width: 0.032 },
    { line: [[0.5, 0.82], [0.68, 0.87]], width: 0.02 },
    { line: [[0.5, 0.82], [0.43, 0.91], [0.33, 0.94], [0.2, 0.9], [0.28, 0.83], [0.38, 0.8], [0.5, 0.82]], width: 0.032 },
    { line: [[0.2, 0.55], [0.19, 0.44], [0.23, 0.34]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 10 },
};
