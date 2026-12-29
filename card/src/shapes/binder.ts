import { rounded } from './draw';
import type { Shape } from './shape';

/** A ring binder standing up, seen from its spine. */
export const binder: Shape = {
  id: 'binder',
  label: 'Binder',
  family: 'tools',
  keywords: ['binder', 'binders', 'ring binder', 'three ring binder', 'loose leaf', 'hole punch', 'hole puncher'],
  except: ['binder clip', 'binder clips'],
  outline: [
    // The spine.
    { line: [[0.08, 0.06], [0.42, 0.06], [0.42, 0.86], [0.08, 0.86], [0.08, 0.06]], width: 0.045, weight: 1.2 },
    { line: rounded(0.16, 0.44, 0.34, 0.76, 0.02), width: 0.028 },
    { line: [[0.21, 0.66], [0.29, 0.66]], width: 0.022 },
    { line: [[0.21, 0.57], [0.29, 0.57]], width: 0.022 },
    // The finger hole.
    { arc: [0.25, 0.23, 0.07, 0, 360], width: 0.034 },
    // The front cover, and the back one behind the pages.
    { line: [[0.42, 0.06], [0.92, 0.16], [0.92, 0.94], [0.42, 0.86]], width: 0.042 },
    { line: [[0.08, 0.86], [0.56, 0.96], [0.92, 0.94]], width: 0.032 },
    { line: [[0.2, 0.89], [0.36, 0.86]], width: 0.018 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 24 },
};
