import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const R = 0.125;
/** The lit limb of a moon on its right (`side` 1) or its left (-1), closed by an inner edge that bulges by `bulge`. */
const lit = ([cx, cy]: XY, side: 1 | -1, bulge: number): XY[] => {
  const steps = [-90, -60, -30, 0, 30, 60, 90];
  const limb = steps.map((turn): XY => {
    const [x, y] = around([0, 0], R, turn);
    return [cx + side * x, cy + y];
  });
  const inner = [...steps].reverse().map((turn): XY => {
    const [x, y] = around([0, 0], R, turn);
    return [cx + side * x * bulge, cy + y];
  });
  return [...limb, ...inner];
};

const places: XY[] = [[0.15, 0.27], [0.24, 0.6], [0.5, 0.8], [0.76, 0.6], [0.85, 0.27]];
const rim = (at: XY, part: string): Piece => ({ arc: [...at, R, 0, 360], width: 0.026, part });
const [first, second, third, fourth, fifth] = places as [XY, XY, XY, XY, XY];

export const moonPhases: Shape = {
  id: 'moon-phases',
  label: 'Moon phases',
  family: 'time',
  keywords: ['moon phase', 'moon phases', 'phase of the moon', 'phases of the moon', 'full moon', 'new moon', 'crescent moon', 'half moon', 'waxing', 'waning', 'lunar', 'first quarter moon'],
  outline: [
    rim(first, 'phase1'),
    { fill: lit(first, 1, 0.35), weight: 0.9, part: 'phase1' },
    rim(second, 'phase2'),
    { fill: lit(second, 1, 0), weight: 0.7, part: 'phase2' },
    rim(third, 'phase3'),
    { fill: disc(...third, R), weight: 0.6, part: 'phase3' },
    rim(fourth, 'phase4'),
    { fill: lit(fourth, -1, 0), weight: 0.7, part: 'phase4' },
    rim(fifth, 'phase5'),
    { fill: lit(fifth, -1, 0.35), weight: 0.9, part: 'phase5' },
  ],
  motion: { kind: 'signal', parts: ['phase1', 'phase2', 'phase3', 'phase4', 'phase5'], seconds: 4, low: 0.3 },
};
