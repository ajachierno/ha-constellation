import { rounded } from './draw';
import type { Shape } from './shape';

export const equation: Shape = {
  id: 'equation',
  label: 'Equation',
  family: 'data',
  keywords: ['equation', 'equations', 'algebra', 'calculus', 'math problem', 'math problems', 'math homework', 'chalkboard', 'blackboard', 'theory of relativity'],
  outline: [
    // The board, and the ledge with its chalk.
    { line: rounded(0.03, 0.2, 0.97, 0.87, 0.04), width: 0.044 },
    { line: [[0.12, 0.11], [0.88, 0.11]], width: 0.036 },
    { line: [[0.62, 0.155], [0.74, 0.155]], width: 0.034, weight: 1.4 },
    // E = m c squared.
    { line: [[0.26, 0.4], [0.13, 0.4], [0.13, 0.66], [0.26, 0.66]], width: 0.036, weight: 1.2, part: 'energy' },
    { line: [[0.13, 0.53], [0.24, 0.53]], width: 0.036, weight: 1.2, part: 'energy' },
    { line: [[0.32, 0.57], [0.43, 0.57]], width: 0.034, weight: 1.2, part: 'equals' },
    { line: [[0.32, 0.48], [0.43, 0.48]], width: 0.034, weight: 1.2, part: 'equals' },
    { line: [[0.49, 0.4], [0.49, 0.58]], width: 0.034, weight: 1.2, part: 'mass' },
    { line: [[0.49, 0.55], [0.52, 0.58], [0.55, 0.58], [0.57, 0.55], [0.57, 0.4]], width: 0.034, weight: 1.2, part: 'mass' },
    { line: [[0.57, 0.55], [0.6, 0.58], [0.63, 0.58], [0.65, 0.55], [0.65, 0.4]], width: 0.034, weight: 1.2, part: 'mass' },
    { arc: [0.785, 0.49, 0.075, 50, 310], ry: 0.09, width: 0.034, weight: 1.2, part: 'light' },
    { line: [[0.83, 0.71], [0.845, 0.745], [0.875, 0.745], [0.89, 0.715], [0.88, 0.685], [0.83, 0.62], [0.9, 0.62]], width: 0.026, weight: 1.4, part: 'light' },
  ],
  // The formula is gone over from left to right.
  motion: { kind: 'signal', parts: ['energy', 'equals', 'mass', 'light'], seconds: 3.6, low: 0.4 },
};
