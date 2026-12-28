import type { Piece, Shape } from './shape';

export const hikingBoot: Shape = {
  id: 'hiking-boot',
  label: 'Hiking boot',
  family: 'travel',
  keywords: ['hike', 'hikes', 'hiking', 'hiking trail', 'hiking boots', 'hiking boot', 'nature walk'],
  except: ['price hike', 'price hikes', 'rate hike', 'rate hikes'],
  outline: [
    // The upper.
    { line: [[0.12, 0.24], [0.13, 0.46], [0.1, 0.88], [0.5, 0.92], [0.52, 0.64], [0.6, 0.54], [0.8, 0.47], [0.91, 0.38], [0.93, 0.24]], width: 0.042 },
    // The collar.
    { line: [[0.11, 0.77], [0.51, 0.8]], width: 0.028 },
    // The sole and its tread.
    { line: [[0.07, 0.24], [0.96, 0.24], [0.95, 0.15], [0.86, 0.15], [0.83, 0.08], [0.73, 0.08], [0.7, 0.15], [0.63, 0.15], [0.6, 0.08], [0.5, 0.08], [0.47, 0.15], [0.4, 0.15], [0.37, 0.08], [0.1, 0.08], [0.07, 0.24]], width: 0.036 },
    // The laces.
    ...([[0.36, 0.68, 0.53, 0.71], [0.36, 0.58, 0.55, 0.62], [0.4, 0.48, 0.61, 0.54], [0.49, 0.4, 0.7, 0.51]] as const).map(
      ([ax, ay, bx, by]): Piece => ({ line: [[ax, ay], [bx, by]], width: 0.03 }),
    ),
    // The toe cap.
    { arc: [0.94, 0.24, 0.22, 122, 180], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 1.8, degrees: 9 },
};
