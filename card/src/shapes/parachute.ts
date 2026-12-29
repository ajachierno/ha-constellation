import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const scallops = [0.16, 0.387, 0.613, 0.84].map((x): Piece => ({ arc: [x, 0.58, 0.113, 180, 0], ry: 0.055, width: 0.03 }));

export const parachute: Shape = {
  id: 'parachute',
  label: 'Parachute',
  family: 'travel',
  keywords: ['parachute', 'parachutes', 'parachuting', 'parachutist', 'skydive', 'skydiver', 'skydivers', 'skydiving', 'paragliding'],
  except: ['golden parachute'],
  outline: [
    { arc: [0.5, 0.58, 0.453, 180, 0], ry: 0.39, width: 0.045 },
    ...scallops,
    // The seams of the canopy.
    ...mirrored([[0.273, 0.58], [0.3, 0.76], [0.38, 0.89], [0.5, 0.97]], { width: 0.02 }),
    { line: [[0.5, 0.58], [0.5, 0.97]], width: 0.02 },
    // The cords.
    ...mirrored([[0.047, 0.57], [0.4, 0.27]], { width: 0.02 }),
    ...mirrored([[0.273, 0.57], [0.4, 0.27]], { width: 0.02 }),
    // Whoever hangs from them.
    { arc: [0.5, 0.25, 0.05, 0, 360], width: 0.032, weight: 1.4 },
    { line: [[0.5, 0.185], [0.5, 0.1]], width: 0.045, weight: 1.4 },
    ...mirrored([[0.5, 0.17], [0.4, 0.27]], { width: 0.026, weight: 1.3 }),
    ...mirrored([[0.5, 0.1], [0.44, 0.02]], { width: 0.03, weight: 1.3 }),
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 8 },
};
