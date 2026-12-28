import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheels = ([[0.21, 0.2, 0.14], [0.52, 0.16, 0.1], [0.76, 0.16, 0.1]] as const).map(([x, y, radius], i) => {
  const part = `wheel${i + 1}`;
  const centre: XY = [x, y];
  const pieces: Piece[] = [
    { arc: [x, y, radius, 0, 360], width: 0.035, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, radius - 0.03, turn), around(centre, radius - 0.03, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

export const train: Shape = {
  id: 'train',
  label: 'Train',
  family: 'travel',
  keywords: ['train', 'trains', 'railway', 'railroad', 'train station', 'subway', 'locomotive'],
  except: ['train of thought', 'train for', 'train your', 'to train'],
  // A steam engine, which nobody takes for a bus.
  outline: [
    { line: [[0.06, 0.34], [0.06, 0.74], [0.38, 0.74], [0.38, 0.32]], width: 0.04 },
    { line: [[0.02, 0.76], [0.43, 0.76]], width: 0.045 },
    { line: [[0.13, 0.5], [0.13, 0.65], [0.3, 0.65], [0.3, 0.5], [0.13, 0.5]], width: 0.022 },
    { line: [[0.38, 0.6], [0.84, 0.6], [0.88, 0.54], [0.88, 0.32], [0.38, 0.32]], width: 0.04 },
    { line: [[0.88, 0.32], [0.98, 0.08], [0.88, 0.08]], width: 0.03 },
    { line: [[0.7, 0.6], [0.67, 0.78], [0.83, 0.78], [0.8, 0.6]], width: 0.035 },
    { arc: [0.54, 0.6, 0.055, 0, 180], width: 0.028 },
    ...wheels.flatMap(({ pieces }) => pieces),
    { fill: disc(0.72, 0.86, 0.035), weight: 1.4, part: 'puff1' },
    { fill: disc(0.62, 0.91, 0.045), weight: 1.2, part: 'puff2' },
    { fill: disc(0.48, 0.93, 0.055), part: 'puff3' },
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.16],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'signal', parts: ['puff1', 'puff2', 'puff3'], seconds: 1.8, low: 0.2 },
  ],
};
