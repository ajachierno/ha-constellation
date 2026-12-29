import { around } from './draw';
import type { Shape, XY } from './shape';

const RIGHT: readonly XY[] = [[0.5, 0.96], [0.6, 0.89], [0.71, 0.89], [0.81, 0.95], [0.93, 0.81], [0.86, 0.68], [0.89, 0.46], [0.79, 0.25], [0.5, 0.04]];
const edge: XY[] = [...RIGHT, ...RIGHT.slice(0, -1).reverse().map(([x, y]): XY => [1 - x, y])];
const star = Array.from({ length: 11 }, (_, i) => around([0.5, 0.52], i % 2 ? 0.085 : 0.205, 90 + i * 36));

export const policeBadge: Shape = {
  id: 'police-badge',
  label: 'Police badge',
  family: 'warning',
  keywords: ['police badge', 'police department', 'police chief', 'police report', 'sheriff', 'sheriffs', 'detective', 'detectives', 'law enforcement', 'investigators', 'state troopers'],
  outline: [
    { line: edge, width: 0.048 },
    { arc: [0.5, 0.52, 0.27, 0, 360], width: 0.028 },
    { line: star, width: 0.034, weight: 1.2 },
    { fill: star, weight: 0.3 },
  ],
  motion: { kind: 'sway', seconds: 4.5, degrees: 34 },
};
