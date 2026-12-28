import type { Shape } from './shape';

export const warning: Shape = {
  id: 'warning',
  label: 'Warning',
  family: 'warning',
  urgent: true,
  keywords: ['error', 'errors', 'failed', 'failure', 'failures', 'warning', 'warnings'],
  weak: ['problem', 'problems'],
  except: ['error on my part', 'fair warning', 'failed to find'],
  outline: [
    { line: [[0.5, 0.93], [0.03, 0.1], [0.97, 0.1], [0.5, 0.93]], width: 0.05 },
    { line: [[0.5, 0.66], [0.5, 0.36]], width: 0.075, weight: 1.8 },
    { arc: [0.5, 0.23, 0.022, 0, 360], width: 0.045, weight: 2.4 },
  ],
  motion: { kind: 'flash', seconds: 1.4, low: 0.25 },
  // The amber the sphere has while a call connects.
  tint: [255, 170, 60],
};
