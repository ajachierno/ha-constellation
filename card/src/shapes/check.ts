import type { Shape } from './shape';

export const check: Shape = {
  id: 'check',
  label: 'Check mark',
  family: 'good news',
  keywords: ['finished', 'completed'],
  weak: ['done', 'success', 'complete'],
  // Asking about the listener, not saying that something is.
  except: ['you finished', 'you have finished', "you've finished", 'you are finished', "you're finished"],
  outline: [{ line: [[0.08, 0.5], [0.38, 0.19], [0.92, 0.83]], width: 0.11 }],
  motion: { kind: 'draw', seconds: 5 },
};
