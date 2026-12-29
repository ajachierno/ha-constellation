import { rounded } from './draw';
import type { Shape } from './shape';

export const soap: Shape = {
  id: 'soap',
  label: 'Soap',
  family: 'home',
  keywords: ['soap', 'soapy', 'bar of soap', 'hand soap', 'dish soap', 'wash your hands', 'washing your hands', 'lather', 'soap dispenser'],
  except: ['soap opera', 'soap operas', 'soap box'],
  outline: [
    { line: rounded(0.05, 0.1, 0.95, 0.6, 0.17), width: 0.048 },
    { line: rounded(0.14, 0.18, 0.86, 0.52, 0.11), width: 0.022 },
    // S, O, A, P.
    { line: [[0.35, 0.42], [0.32, 0.45], [0.26, 0.45], [0.23, 0.42], [0.24, 0.38], [0.29, 0.355], [0.34, 0.33], [0.35, 0.29], [0.32, 0.25], [0.26, 0.25], [0.23, 0.28]], width: 0.028 },
    { arc: [0.45, 0.35, 0.055, 0, 360], ry: 0.1, width: 0.028 },
    { line: [[0.55, 0.25], [0.61, 0.45], [0.67, 0.25]], width: 0.028 },
    { line: [[0.575, 0.32], [0.645, 0.32]], width: 0.024 },
    { line: [[0.72, 0.25], [0.72, 0.45], [0.78, 0.45], [0.81, 0.4], [0.78, 0.35], [0.72, 0.35]], width: 0.028 },
    { arc: [0.26, 0.74, 0.07, 0, 360], width: 0.03, part: 'bubble1' },
    { arc: [0.47, 0.79, 0.105, 0, 360], width: 0.032, part: 'bubble2' },
    { arc: [0.71, 0.73, 0.06, 0, 360], width: 0.03, part: 'bubble3' },
  ],
  motion: { kind: 'fall', parts: ['bubble2', 'bubble1', 'bubble3'], seconds: 3, distance: -0.09 },
};
