import type { Shape } from './shape';

export const globe: Shape = {
  id: 'globe',
  label: 'Globe',
  family: 'travel',
  keywords: ['globe', 'the earth', 'planet earth', 'around the world', 'in the world', 'worldwide', 'geography', 'continent', 'continents'],
  weak: ['earth', 'world', 'global'],
  outline: [
    { arc: [0.52, 0.6, 0.32, 0, 360], width: 0.046 },
    // Lines of longitude and latitude.
    { arc: [0.52, 0.6, 0.14, 0, 360], ry: 0.32, width: 0.026 },
    { line: [[0.2, 0.6], [0.84, 0.6]], width: 0.026 },
    { line: [[0.25, 0.77], [0.79, 0.77]], width: 0.026 },
    { line: [[0.25, 0.43], [0.79, 0.43]], width: 0.026 },
    // The stand.
    { arc: [0.52, 0.6, 0.4, 115, 290], width: 0.036 },
    { line: [[0.52, 0.2], [0.52, 0.06]], width: 0.042 },
    { line: [[0.3, 0.05], [0.74, 0.05]], width: 0.048 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 36 },
};
