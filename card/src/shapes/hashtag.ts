import type { Shape } from './shape';

export const hashtag: Shape = {
  id: 'hashtag',
  label: 'Hashtag',
  family: 'data',
  keywords: ['hashtag', 'hashtags', 'trending', 'pound sign', 'social media'],
  outline: [
    { line: [[0.3, 0.07], [0.42, 0.93]], width: 0.08 },
    { line: [[0.6, 0.07], [0.72, 0.93]], width: 0.08 },
    { line: [[0.1, 0.65], [0.94, 0.65]], width: 0.08 },
    { line: [[0.06, 0.35], [0.9, 0.35]], width: 0.08 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 7 },
};
