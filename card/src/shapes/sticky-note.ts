import { disc } from './draw';
import type { Shape } from './shape';

export const stickyNote: Shape = {
  id: 'sticky-note',
  label: 'Sticky note',
  family: 'data',
  keywords: ['sticky note', 'sticky notes', 'make a note', 'made a note', 'left a note', 'your note', 'your notes', 'note to self', 'jot down', 'jotted down', 'memo', 'memos'],
  outline: [
    { line: [[0.92, 0.32], [0.92, 0.86], [0.08, 0.86], [0.08, 0.04], [0.64, 0.04], [0.92, 0.32]], width: 0.046 },
    // The corner that has curled up.
    { line: [[0.64, 0.04], [0.68, 0.28], [0.92, 0.32]], width: 0.036 },
    // The pin that holds it.
    { arc: [0.5, 0.86, 0.085, 0, 360], width: 0.036 },
    { fill: disc(0.5, 0.86, 0.045), weight: 1.4 },
    { line: [[0.22, 0.64], [0.78, 0.64]], width: 0.034 },
    { line: [[0.22, 0.48], [0.78, 0.48]], width: 0.034 },
    { line: [[0.22, 0.32], [0.52, 0.32]], width: 0.034 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 5 },
};
