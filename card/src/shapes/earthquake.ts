import type { Shape } from './shape';

/** Ground split by a crack, with the shaking written out above it. */
export const earthquake: Shape = {
  id: 'earthquake',
  label: 'Earthquake',
  family: 'warning',
  keywords: ['earthquake', 'earthquakes', 'quake', 'quakes', 'aftershock', 'aftershocks', 'seismic', 'seismograph', 'richter scale', 'fault line', 'tectonic plates', 'tremor', 'tremors'],
  weak: ['magnitude', 'epicenter'],
  outline: [
    {
      line: [[0.03, 0.76], [0.2, 0.76], [0.26, 0.83], [0.32, 0.68], [0.39, 0.92], [0.46, 0.57], [0.54, 0.96], [0.61, 0.62], [0.67, 0.84], [0.73, 0.72], [0.78, 0.76], [0.97, 0.76]],
      width: 0.034,
      part: 'trace',
    },
    // The two halves of the ground.
    { line: [[0.03, 0.05], [0.03, 0.46], [0.42, 0.46], [0.33, 0.34], [0.45, 0.25], [0.36, 0.15], [0.42, 0.05], [0.03, 0.05]], width: 0.046, part: 'left' },
    { line: [[0.97, 0.05], [0.97, 0.4], [0.6, 0.4], [0.5, 0.31], [0.62, 0.2], [0.53, 0.12], [0.57, 0.05], [0.97, 0.05]], width: 0.046, part: 'right' },
  ],
  motion: [
    { kind: 'bob', part: 'left', seconds: 0.7, y: 0.02 },
    { kind: 'bob', part: 'right', seconds: 0.7, y: -0.02 },
  ],
};
