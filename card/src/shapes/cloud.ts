import { cloudOutline } from './draw';
import type { Shape } from './shape';

export const cloud: Shape = {
  id: 'cloud',
  label: 'Cloud',
  family: 'data',
  keywords: ['cloud', 'backup', 'backups', 'synced'],
  weak: ['sync', 'upload'],
  except: ['backup plan', 'in sync'],
  outline: [
    // Closed along its flat base, with the arrow well inside it.
    ...cloudOutline(-0.17),
    { line: [[0.495, 0.33], [0.495, 0.58]], width: 0.05, weight: 1.3, part: 'arrow' },
    { line: [[0.39, 0.5], [0.495, 0.61], [0.6, 0.5]], width: 0.05, weight: 1.3, part: 'arrow' },
  ],
  motion: [
    { kind: 'bob', seconds: 3.6, y: 0.025 },
    { kind: 'shift', part: 'arrow', seconds: 1.8, y: 0.05 },
  ],
};
