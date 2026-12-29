import type { Piece, Shape } from './shape';

const strips = Array.from({ length: 6 }, (_, i): Piece => {
  const x = 0.26 + i * 0.096;
  const end = i % 2 ? 0.14 : 0.08;
  return { line: [[x, 0.4], [x + 0.014, 0.32], [x - 0.014, 0.23], [x + 0.01, end]], width: 0.03, part: 'strips' };
});

export const paperShredder: Shape = {
  id: 'paper-shredder',
  label: 'Paper shredder',
  family: 'tools',
  keywords: ['paper shredder', 'shredder', 'shredders', 'shredding', 'shred it', 'shred documents', 'shred the documents', 'shredded paper'],
  except: ['cheese shredder'],
  outline: [
    // The sheet going in.
    { line: [[0.24, 0.64], [0.24, 0.96], [0.76, 0.96], [0.76, 0.64]], width: 0.04, part: 'sheet' },
    { line: [[0.34, 0.86], [0.66, 0.86]], width: 0.026, part: 'sheet' },
    { line: [[0.34, 0.76], [0.66, 0.76]], width: 0.026, part: 'sheet' },
    // The machine and its button.
    { line: [[0.05, 0.44], [0.95, 0.44], [0.95, 0.58], [0.91, 0.62], [0.09, 0.62], [0.05, 0.58], [0.05, 0.44]], width: 0.045, weight: 1.2 },
    { line: [[0.18, 0.53], [0.7, 0.53]], width: 0.022 },
    { line: [[0.8, 0.53], [0.86, 0.53]], width: 0.05 },
    // The bin, and the strips.
    { line: [[0.11, 0.44], [0.16, 0.03], [0.84, 0.03], [0.89, 0.44]], width: 0.04 },
    ...strips,
  ],
  motion: { kind: 'shift', part: 'sheet', seconds: 2.6, y: -0.06 },
};
