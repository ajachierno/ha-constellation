import type { Shape } from './shape';

export const pi: Shape = {
  id: 'pi',
  label: 'Pi sign',
  family: 'data',
  keywords: ['pi day', 'value of pi', 'digits of pi', 'pi is', 'mathematics', 'geometry', 'trigonometry', 'circumference'],
  weak: ['pi', 'radius', 'diameter'],
  except: ['raspberry pi', 'raspberry pi is'],
  outline: [
    { line: [[0.06, 0.68], [0.1, 0.77], [0.17, 0.83], [0.27, 0.85], [0.94, 0.85]], width: 0.085 },
    { line: [[0.38, 0.84], [0.37, 0.6], [0.33, 0.36], [0.27, 0.2], [0.18, 0.1]], width: 0.085 },
    { line: [[0.67, 0.84], [0.65, 0.5], [0.65, 0.28], [0.69, 0.16], [0.77, 0.11], [0.86, 0.14], [0.92, 0.24]], width: 0.085 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 32 },
};
