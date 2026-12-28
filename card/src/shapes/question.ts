import { disc } from './draw';
import type { Shape } from './shape';

export const question: Shape = {
  id: 'question',
  label: 'Question mark',
  family: 'warning',
  keywords: ['not sure', "don't know", 'unclear'],
  weak: ['question', 'questions'],
  evenAfterNo: true,
  outline: [
    { arc: [0.5, 0.7, 0.23, 170, -62], width: 0.09 },
    { line: [[0.608, 0.497], [0.5, 0.4], [0.5, 0.29]], width: 0.09 },
    { fill: disc(0.5, 0.11, 0.065), weight: 1.1 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 10 },
};
