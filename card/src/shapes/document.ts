import type { Piece, Shape } from './shape';

const lines = [0.58, 0.45, 0.32, 0.19].map((y, i): Piece => ({ line: [[0.28, y], [i === 3 ? 0.55 : 0.72, y]], width: 0.03 }));

export const document: Shape = {
  id: 'document',
  label: 'Document',
  family: 'data',
  keywords: ['document', 'documents', 'pdf', 'the report', 'the file'],
  weak: ['report', 'file', 'page'],
  except: ['to report'],
  outline: [
    { line: [[0.15, 0.03], [0.15, 0.97], [0.6, 0.97], [0.85, 0.73], [0.85, 0.03], [0.15, 0.03]], width: 0.04 },
    { line: [[0.6, 0.97], [0.6, 0.73], [0.85, 0.73]], width: 0.03 },
    ...lines,
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 28 },
};
