import type { Shape } from './shape';

export const key: Shape = {
  id: 'key',
  label: 'Key',
  family: 'tools',
  keywords: ['api key', 'house key', 'spare key', 'car key', 'car keys', 'token', 'credential'],
  weak: ['key', 'keys'],
  except: ['by the same token', 'token of'],
  outline: [
    { arc: [0.24, 0.52, 0.2, 0, 360], width: 0.055 },
    { arc: [0.2, 0.52, 0.06, 0, 360], width: 0.03 },
    { line: [[0.44, 0.52], [0.98, 0.52]], width: 0.06 },
    { line: [[0.78, 0.5], [0.78, 0.35]], width: 0.055 },
    { line: [[0.93, 0.5], [0.93, 0.31]], width: 0.055 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 18 },
};
