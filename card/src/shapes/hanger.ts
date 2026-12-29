import type { Shape } from './shape';

export const hanger: Shape = {
  id: 'hanger',
  label: 'Clothes hanger',
  family: 'home',
  keywords: ['hanger', 'hangers', 'coat hanger', 'coat hangers', 'clothes hanger', 'clothes hangers'],
  except: ['cliff hanger', 'hanger steak'],
  outline: [
    // The hook.
    { arc: [0.5, 0.8, 0.1, 175, -90], width: 0.04, weight: 1.2 },
    { line: [[0.5, 0.7], [0.5, 0.58]], width: 0.04, weight: 1.2 },
    // The shoulders and the bar.
    {
      line: [
        [0.5, 0.58], [0.4, 0.54], [0.09, 0.34], [0.05, 0.29], [0.06, 0.23], [0.12, 0.2],
        [0.88, 0.2], [0.94, 0.23], [0.95, 0.29], [0.91, 0.34], [0.6, 0.54], [0.5, 0.58],
      ],
      width: 0.05,
    },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 9 },
  depth: 0.07,
};
