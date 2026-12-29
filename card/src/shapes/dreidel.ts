import type { Shape } from './shape';

export const dreidel: Shape = {
  id: 'dreidel',
  label: 'Dreidel',
  family: 'good news',
  keywords: ['dreidel', 'dreidels', 'spin the dreidel', 'hanukkah gelt', 'chocolate gelt'],
  outline: [
    // The two sides that show, and the top.
    { line: [[0.14, 0.72], [0.14, 0.37], [0.57, 0.29], [0.88, 0.39], [0.88, 0.74], [0.57, 0.64], [0.14, 0.72]], width: 0.042 },
    { line: [[0.14, 0.72], [0.45, 0.81], [0.88, 0.74]], width: 0.036 },
    { line: [[0.57, 0.64], [0.57, 0.29]], width: 0.036 },
    // The point it spins on.
    { line: [[0.14, 0.37], [0.51, 0.03], [0.88, 0.39]], width: 0.042 },
    { line: [[0.57, 0.29], [0.51, 0.03]], width: 0.03 },
    // The stem.
    { line: [[0.47, 0.74], [0.47, 0.97], [0.55, 0.97], [0.55, 0.74]], width: 0.034 },
    // The letters shin and nun.
    { line: [[0.235, 0.61], [0.265, 0.435], [0.455, 0.4], [0.485, 0.565]], width: 0.032, weight: 1.2 },
    { line: [[0.36, 0.585], [0.36, 0.425]], width: 0.032, weight: 1.2 },
    { line: [[0.67, 0.6], [0.775, 0.633], [0.775, 0.45], [0.66, 0.413]], width: 0.032, weight: 1.2 },
  ],
  motion: { kind: 'sway', seconds: 2.4, degrees: 32 },
};
