import type { Shape } from './shape';

export const person: Shape = {
  id: 'person',
  label: 'Person',
  family: 'home',
  keywords: ['person detected', 'a person', 'someone is at', 'a visitor', 'visitors', 'houseguest', 'house guest', 'contact info'],
  weak: ['person', 'someone'],
  // As on a sign.
  outline: [
    { arc: [0.5, 0.86, 0.1, 0, 360], width: 0.042 },
    {
      line: [
        [0.36, 0.71], [0.64, 0.71], [0.71, 0.68], [0.74, 0.61], [0.74, 0.38], [0.7, 0.35], [0.66, 0.38], [0.66, 0.58], [0.63, 0.58],
        [0.63, 0.06], [0.59, 0.03], [0.565, 0.03], [0.535, 0.06], [0.535, 0.36], [0.465, 0.36], [0.465, 0.06], [0.435, 0.03], [0.41, 0.03], [0.37, 0.06],
        [0.37, 0.58], [0.34, 0.58], [0.34, 0.38], [0.3, 0.35], [0.26, 0.38], [0.26, 0.61], [0.29, 0.68], [0.36, 0.71],
      ],
      width: 0.036,
    },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 32 },
};
