import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.27];
const ticks = [0, 1, 2, 3, 4, 5, 6].map((i): Piece => ({
  line: [around(HUB, 0.34, i * 30), around(HUB, i % 3 ? 0.375 : 0.39, i * 30)],
  width: 0.018,
}));

export const gauge: Shape = {
  id: 'gauge',
  label: 'Gauge',
  family: 'data',
  keywords: ['usage'],
  weak: ['budget', 'spend'],
  // How near a limit is cannot be known here.
  except: ['usage limit', 'usage limits', 'usage quota'],
  outline: [
    { arc: [...HUB, 0.45, 180, 0], width: 0.05 },
    ...ticks,
    { line: [[0.03, 0.2], [0.97, 0.2]], width: 0.025 },
    { line: [HUB, around(HUB, 0.3, 135)], width: 0.035, weight: 1.6, part: 'needle' },
    { fill: disc(0.5, 0.27, 0.04), weight: 2 },
  ],
  // To and fro without end, so that it stands for no reading.
  motion: { kind: 'acts', seconds: 4, acts: { needle: { turn: [[0, 0], [1.6, -90], [2.2, -90], [3.8, 0]], pivot: HUB } } },
};
