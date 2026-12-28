import type { Shape } from './shape';

export const heartbeat: Shape = {
  id: 'heartbeat',
  label: 'Heartbeat',
  family: 'data',
  keywords: ['heartbeat', 'blood pressure', 'beats per minute', 'resting heart rate'],
  weak: ['pulse', 'bpm'],
  outline: [
    {
      line: [[0.03, 0.46], [0.2, 0.46], [0.27, 0.57], [0.34, 0.46], [0.4, 0.46], [0.49, 0.92], [0.59, 0.1], [0.66, 0.46], [0.73, 0.46], [0.8, 0.59], [0.87, 0.46], [0.97, 0.46]],
      width: 0.05,
    },
  ],
  motion: { kind: 'pulse', seconds: 1.1, amount: 0.05 },
};
