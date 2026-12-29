import type { Shape } from './shape';

export const tombstone: Shape = {
  id: 'tombstone',
  label: 'Tombstone',
  family: 'home',
  keywords: ['tombstone', 'tombstones', 'headstone', 'headstones', 'gravestone', 'gravestones', 'graveyard', 'graveyards', 'cemetery', 'cemeteries'],
  except: ['graveyard shift'],
  outline: [
    { line: [[0.2, 0.17], [0.2, 0.66]], width: 0.047 },
    { arc: [0.5, 0.66, 0.3, 0, 180], width: 0.047 },
    { line: [[0.8, 0.66], [0.8, 0.17]], width: 0.047 },
    // The plinth and the ground.
    { line: [[0.12, 0.05], [0.12, 0.17], [0.88, 0.17], [0.88, 0.05]], width: 0.042 },
    { line: [[0.03, 0.05], [0.97, 0.05]], width: 0.042 },
    // R I P.
    { line: [[0.31, 0.5], [0.31, 0.72], [0.38, 0.72], [0.415, 0.69], [0.415, 0.64], [0.38, 0.61], [0.31, 0.61]], width: 0.032, weight: 1.2 },
    { line: [[0.365, 0.61], [0.42, 0.5]], width: 0.032, weight: 1.2 },
    { line: [[0.5, 0.5], [0.5, 0.72]], width: 0.032, weight: 1.2 },
    { line: [[0.59, 0.5], [0.59, 0.72], [0.66, 0.72], [0.695, 0.69], [0.695, 0.64], [0.66, 0.61], [0.59, 0.61]], width: 0.032, weight: 1.2 },
    { line: [[0.34, 0.36], [0.66, 0.36]], width: 0.026 },
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 18 },
};
