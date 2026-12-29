import type { Shape } from './shape';

export const witchHat: Shape = {
  id: 'witch-hat',
  label: 'Witch hat',
  family: 'home',
  keywords: ['witch', 'witches', 'witch hat', "witch's hat", 'witchcraft', 'hocus pocus'],
  except: ['witch hazel', 'witch hunt'],
  outline: [
    // The brim.
    { arc: [0.5, 0.18, 0.47, 0, 360], ry: 0.13, width: 0.045 },
    // The cone, with its tip bent over.
    { line: [[0.23, 0.22], [0.32, 0.46], [0.39, 0.7], [0.46, 0.85], [0.57, 0.94], [0.8, 0.9], [0.68, 0.84], [0.63, 0.75], [0.67, 0.5], [0.77, 0.22]], width: 0.045 },
    { arc: [0.5, 0.22, 0.27, 180, 360], ry: 0.07, width: 0.034 },
    // The band and its buckle.
    { arc: [0.5, 0.36, 0.22, 180, 360], ry: 0.06, width: 0.034 },
    { line: [[0.42, 0.33], [0.42, 0.13], [0.58, 0.13], [0.58, 0.33], [0.42, 0.33]], width: 0.032, weight: 1.2 },
    // A crease.
    { line: [[0.46, 0.7], [0.55, 0.72]], width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 8 },
};
