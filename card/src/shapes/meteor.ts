import type { Shape } from './shape';

export const meteor: Shape = {
  id: 'meteor',
  label: 'Meteor',
  family: 'data',
  keywords: ['meteors', 'meteor', 'meteorite', 'meteorites', 'fireball', 'fireballs', 'shooting star', 'shooting stars', 'falling star', 'perseids', 'geminids', 'leonids'],
  except: ['fireball whiskey', 'fireball whisky'],
  outline: [
    // The rock.
    {
      line: [[0.56, 0.45], [0.7, 0.5], [0.85, 0.44], [0.94, 0.3], [0.9, 0.15], [0.77, 0.06], [0.62, 0.08], [0.51, 0.17], [0.48, 0.32], [0.56, 0.45]],
      width: 0.048,
    },
    { arc: [0.66, 0.34, 0.055, 0, 360], width: 0.028 },
    { arc: [0.79, 0.22, 0.042, 0, 360], width: 0.026 },
    // The fire it trails.
    {
      line: [[0.4, 0.2], [0.29, 0.33], [0.23, 0.48], [0.2, 0.44], [0.13, 0.62], [0.06, 0.94], [0.3, 0.76], [0.42, 0.72], [0.4, 0.78], [0.62, 0.68], [0.79, 0.56]],
      width: 0.044,
      part: 'fire',
    },
    { line: [[0.44, 0.44], [0.33, 0.55], [0.23, 0.72], [0.4, 0.62], [0.54, 0.56]], width: 0.034, part: 'core' },
  ],
  motion: [
    { kind: 'bob', seconds: 2.4, x: 0.025, y: -0.025 },
    { kind: 'signal', parts: ['core', 'fire'], seconds: 1.4, low: 0.4 },
  ],
};
