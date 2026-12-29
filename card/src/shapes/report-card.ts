import type { Piece, Shape } from './shape';

export const reportCard: Shape = {
  id: 'report-card',
  label: 'Report card',
  family: 'good news',
  keywords: ['report card', 'report cards', 'good grades', 'school grades', 'final grades', 'your grades', 'test score', 'test scores', 'exam results', 'grade point average', 'gpa', 'honor roll', 'parent teacher conference'],
  outline: [
    { line: [[0.12, 0.03], [0.88, 0.03], [0.88, 0.97], [0.12, 0.97], [0.12, 0.03]], width: 0.042, weight: 1.2 },
    // The grade.
    { line: [[0.23, 0.44], [0.41, 0.87], [0.59, 0.44]], width: 0.055, weight: 1.4, part: 'grade' },
    { line: [[0.3, 0.58], [0.52, 0.58]], width: 0.05, weight: 1.2, part: 'grade' },
    { line: [[0.72, 0.64], [0.72, 0.84]], width: 0.042, weight: 1.2, part: 'grade' },
    { line: [[0.62, 0.74], [0.82, 0.74]], width: 0.042, weight: 1.2, part: 'grade' },
    // The marks by subject.
    ...[0.33, 0.23, 0.13].flatMap((y): Piece[] => [
      { line: [[0.23, y], [0.6, y]], width: 0.026 },
      { line: [[0.69, y], [0.72, y - 0.025], [0.78, y + 0.035]], width: 0.024 },
    ]),
  ],
  motion: { kind: 'pulse', part: 'grade', centre: [0.5, 0.66], seconds: 1.8, amount: 0.08 },
};
