import type { Shape } from './shape';

export const laugh: Shape = {
  id: 'laugh',
  label: 'Laughing face',
  family: 'good news',
  keywords: ['haha', 'ha ha', "that's funny", "that's hilarious", "that's a good one", 'laugh', 'laughing', 'joke', 'jokes'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.045 },
    // Eyes shut tight.
    { line: [[0.22, 0.7], [0.4, 0.62], [0.22, 0.54]], width: 0.04 },
    { line: [[0.78, 0.7], [0.6, 0.62], [0.78, 0.54]], width: 0.04 },
    // A wide open mouth, with the teeth and the tongue.
    { line: [[0.23, 0.45], [0.77, 0.45]], width: 0.042 },
    { arc: [0.5, 0.45, 0.27, 180, 360], width: 0.042 },
    { line: [[0.27, 0.37], [0.73, 0.37]], width: 0.02 },
    { arc: [0.5, 0.18, 0.12, 25, 155], width: 0.022 },
  ],
  motion: [
    { kind: 'bob', seconds: 0.7, y: 0.02 },
    { kind: 'rock', seconds: 2.4, degrees: 8 },
  ],
};
