import { mirrored } from './draw';
import type { Shape } from './shape';

export const jacket: Shape = {
  id: 'jacket',
  label: 'Jacket',
  family: 'home',
  keywords: ['jacket', 'jackets', 'windbreaker', 'light jacket', 'leather jacket', 'denim jacket', 'bomber jacket', 'rain jacket'],
  except: ['life jacket', 'life jackets', 'yellow jacket', 'yellow jackets', 'jacket potato', 'jacket potatoes', 'dust jacket', 'book jacket'],
  outline: [
    // The shoulder, the sleeve and the side, hanging open at the front.
    ...mirrored([[0.36, 0.91], [0.2, 0.83], [0.12, 0.7], [0.03, 0.28], [0.18, 0.24], [0.25, 0.58]], { width: 0.042 }),
    ...mirrored([[0.25, 0.64], [0.25, 0.1], [0.43, 0.1], [0.43, 0.56]], { width: 0.042 }),
    // The ribbed cuffs and waistband.
    ...mirrored([[0.045, 0.35], [0.195, 0.31]], { width: 0.022 }),
    ...mirrored([[0.25, 0.19], [0.43, 0.19]], { width: 0.022 }),
    // The lapels and the back of the collar.
    ...mirrored([[0.36, 0.91], [0.27, 0.72], [0.35, 0.71], [0.33, 0.66], [0.43, 0.56], [0.4, 0.84], [0.36, 0.91]], { width: 0.03 }),
    { arc: [0.5, 0.91, 0.14, 180, 0], ry: 0.05, width: 0.034 },
    { arc: [0.5, 0.86, 0.1, 180, 360], ry: 0.03, width: 0.024 },
    // The pockets.
    ...mirrored([[0.31, 0.43], [0.37, 0.29]], { width: 0.026, weight: 1.3 }),
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 30 },
};
