import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const rows = [0.6, 0.41, 0.22].flatMap((y, i): Piece[] => [
  { line: [[0.24, y], [0.3, y - 0.06], [0.4, y + 0.07]], width: 0.032, part: `row${i + 1}` },
  { line: [[0.5, y], [0.75, y]], width: 0.032, part: `row${i + 1}` },
]);

export const clipboard: Shape = {
  id: 'clipboard',
  label: 'Clipboard',
  family: 'data',
  keywords: ['clipboard', 'checklist', 'checklists', 'to-do list', 'chore list', 'inspection', 'inspections'],
  outline: [
    { line: [[0.32, 0.85], [0.12, 0.85], [0.12, 0.03], [0.88, 0.03], [0.88, 0.85], [0.68, 0.85]], width: 0.045 },
    // The clip.
    { line: [[0.32, 0.77], [0.32, 0.89], [0.41, 0.89], [0.43, 0.97], [0.57, 0.97], [0.59, 0.89], [0.68, 0.89], [0.68, 0.77], [0.32, 0.77]], width: 0.04 },
    ...rows,
  ],
  motion: { kind: 'signal', parts: ['row1', 'row2', 'row3'], seconds: 3.2, low: 0.3 },
};
