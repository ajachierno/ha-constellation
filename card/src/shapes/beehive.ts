import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** Coils of straw from the ground up: half the width of each. */
const coils = [0.36, 0.38, 0.35, 0.28, 0.17].map((half, i): Piece => ({
  line: rounded(0.44 - half, 0.1 + i * 0.145, 0.44 + half, 0.235 + i * 0.145, 0.06),
  width: 0.036,
}));

export const beehive: Shape = {
  id: 'beehive',
  label: 'Beehive',
  family: 'home',
  keywords: ['beehive', 'beehives', 'bee hive', 'bee hives', 'honeycomb', 'beekeeper', 'beekeepers', 'beekeeping', 'apiary', 'jar of honey', 'raw honey', 'local honey'],
  outline: [
    ...coils,
    { line: [[0.39, 0.83], [0.41, 0.89], [0.47, 0.89], [0.49, 0.83]], width: 0.032 },
    { line: [[0.03, 0.06], [0.85, 0.06]], width: 0.042 },
    // The way in.
    { fill: [[0.36, 0.1], [0.36, 0.15], [0.38, 0.19], [0.44, 0.21], [0.5, 0.19], [0.52, 0.15], [0.52, 0.1]], weight: 1.6 },
    // A bee on its way home.
    { arc: [0.85, 0.8, 0.075, 0, 360], ry: 0.05, width: 0.028, part: 'bee' },
    { line: [[0.83, 0.76], [0.83, 0.84]], width: 0.022, part: 'bee' },
    { line: [[0.875, 0.76], [0.875, 0.84]], width: 0.022, part: 'bee' },
    { arc: [0.82, 0.9, 0.032, 0, 360], ry: 0.052, width: 0.022, part: 'bee' },
    { arc: [0.89, 0.9, 0.032, 0, 360], ry: 0.052, width: 0.022, part: 'bee' },
  ],
  motion: { kind: 'bob', part: 'bee', seconds: 2.2, x: 0.025, y: 0.03 },
};
