import { disc } from './draw';
import type { Shape } from './shape';

export const webcam: Shape = {
  id: 'webcam',
  label: 'Webcam',
  family: 'media',
  keywords: ['webcam', 'webcams', 'web camera', 'web cameras', 'video call camera'],
  outline: [
    { arc: [0.5, 0.63, 0.34, 0, 360], width: 0.048 },
    { arc: [0.5, 0.63, 0.19, 0, 360], width: 0.036 },
    { fill: disc(0.5, 0.63, 0.075) },
    // The light that shows it is live.
    { fill: disc(0.5, 0.895, 0.026), weight: 3, part: 'light' },
    // The neck and the foot it stands on.
    { line: [[0.44, 0.28], [0.42, 0.17]], width: 0.034 },
    { line: [[0.56, 0.28], [0.58, 0.17]], width: 0.034 },
    { line: [[0.2, 0.04], [0.24, 0.12], [0.33, 0.17], [0.67, 0.17], [0.76, 0.12], [0.8, 0.04], [0.2, 0.04]], width: 0.044 },
  ],
  motion: [
    { kind: 'signal', parts: ['light'], seconds: 1.8, low: 0.1 },
    { kind: 'sway', seconds: 4.4, degrees: 16 },
  ],
};
