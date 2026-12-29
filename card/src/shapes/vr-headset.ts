import { mirrored } from './draw';
import type { Shape } from './shape';

export const vrHeadset: Shape = {
  id: 'vr-headset',
  label: 'Virtual reality headset',
  family: 'media',
  keywords: ['vr headset', 'vr headsets', 'virtual reality', 'vr game', 'vr games', 'vr goggles', 'vr'],
  outline: [
    // The head that wears it, above the visor and below.
    { arc: [0.5, 0.5, 0.35, 42, 138], ry: 0.46, width: 0.038 },
    { arc: [0.5, 0.5, 0.35, 196, 344], ry: 0.46, width: 0.038 },
    { line: [[0.5, 0.95], [0.5, 0.81]], width: 0.036 },
    { arc: [0.5, 0.25, 0.1, 200, 340], width: 0.032 },
    // The visor, cut away at the bottom for the nose.
    ...mirrored([[0.5, 0.79], [0.12, 0.79], [0.05, 0.73], [0.05, 0.47], [0.12, 0.4], [0.37, 0.4], [0.44, 0.49], [0.5, 0.5]], { width: 0.05, weight: 1.2 }),
    // The light that runs across its front.
    { line: [[0.17, 0.53], [0.29, 0.69]], width: 0.032, part: 'shine' },
    { line: [[0.29, 0.53], [0.41, 0.69]], width: 0.032, part: 'shine' },
  ],
  motion: [
    { kind: 'sway', seconds: 4, degrees: 20 },
    { kind: 'signal', parts: ['shine'], seconds: 2.4, low: 0.2 },
  ],
};
