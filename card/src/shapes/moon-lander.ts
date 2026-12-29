import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const moonLander: Shape = {
  id: 'moon-lander',
  label: 'Moon lander',
  family: 'travel',
  keywords: ['lunar lander', 'moon lander', 'lunar module', 'landed on the moon', 'land on the moon', 'moon mission', 'moon missions', 'lunar surface', 'surface of the moon', 'apollo missions'],
  outline: [
    // The cabin on top.
    { line: [[0.36, 0.56], [0.29, 0.66], [0.29, 0.77], [0.38, 0.87], [0.62, 0.87], [0.71, 0.77], [0.71, 0.66], [0.64, 0.56]], width: 0.044, part: 'ship' },
    { arc: [0.5, 0.715, 0.075, 0, 360], width: 0.032, part: 'ship' },
    { line: [[0.5, 0.87], [0.5, 0.95]], width: 0.028, part: 'ship' },
    { arc: [0.5, 0.99, 0.09, 205, 335], width: 0.03, part: 'ship' },
    // The landing stage, its engine and its legs.
    { line: rounded(0.25, 0.36, 0.75, 0.56, 0.03), width: 0.046, part: 'ship' },
    { line: [[0.45, 0.36], [0.4, 0.24], [0.6, 0.24], [0.55, 0.36]], width: 0.034, part: 'ship' },
    ...mirrored([[0.25, 0.5], [0.1, 0.13]], { width: 0.04, part: 'ship' }),
    ...mirrored([[0.29, 0.36], [0.145, 0.24]], { width: 0.028, part: 'ship' }),
    ...mirrored([[0.03, 0.12], [0.18, 0.12]], { width: 0.042, part: 'ship' }),
    // The ground.
    { line: [[0.03, 0.04], [0.32, 0.04], [0.38, 0.015], [0.5, 0.015], [0.56, 0.04], [0.97, 0.04]], width: 0.028 },
  ],
  motion: { kind: 'bob', seconds: 3.6, y: 0.025, part: 'ship' },
};
