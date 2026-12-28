import type { Shape } from './shape';

export const teapot: Shape = {
  id: 'teapot',
  label: 'Teapot',
  family: 'home',
  keywords: ['tea', 'cup of tea', 'teapot', 'kettle', 'iced tea', 'green tea'],
  outline: [
    // The body, open where the lid sits, and its foot.
    { arc: [0.52, 0.4, 0.29, 118, 422], ry: 0.27, width: 0.045 },
    { line: [[0.38, 0.1], [0.66, 0.1]], width: 0.042 },
    { line: [[0.35, 0.64], [0.69, 0.64]], width: 0.036 },
    { arc: [0.52, 0.64, 0.15, 0, 180], ry: 0.11, width: 0.036 },
    { arc: [0.52, 0.8, 0.045, 0, 360], width: 0.032 },
    // The spout to the left and the handle to the right.
    { line: [[0.24, 0.46], [0.17, 0.5], [0.13, 0.58], [0.1, 0.68], [0.03, 0.7]], width: 0.038 },
    { line: [[0.29, 0.24], [0.17, 0.29], [0.08, 0.42], [0.05, 0.56], [0.03, 0.7]], width: 0.038 },
    { line: [[0.77, 0.54], [0.84, 0.6], [0.91, 0.58], [0.95, 0.5], [0.94, 0.39], [0.88, 0.3], [0.78, 0.26]], width: 0.042 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 13 },
};
