import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const LEAN = (-32 * Math.PI) / 180;
/** A place on the bottle, by how far it is to the right of its middle and up from its base, once it leans. */
const at = (x: number, y: number): XY => [0.24 + x * Math.cos(LEAN) - y * Math.sin(LEAN), 0.085 + x * Math.sin(LEAN) + y * Math.cos(LEAN)];

const drops = ([[-0.2, 0.77], [0.2, 0.77], [-0.14, 0.94], [0.14, 0.94]] as const).map(([x, y], i): Piece => {
  const [cx, cy] = at(x, y);
  return { fill: disc(cx, cy, 0.02), weight: 3, part: `drop${(i % 2) + 1}` };
});

export const champagne: Shape = {
  id: 'champagne',
  label: 'Champagne',
  family: 'good news',
  keywords: [
    'champagne',
    ...['bottle of champagne', 'champagne bottle', 'champagne toast', 'pop the champagne', 'glass of champagne', 'champagne cork'],
    ...['pop the cork', 'sparkling wine', 'bubbly'],
  ],
  except: ['bubbly personality'],
  outline: [
    {
      line: [
        ...[at(0.055, 0.69), at(0.055, 0.5), at(0.08, 0.43), at(0.13, 0.36), at(0.145, 0.29), at(0.145, 0.03), at(0.12, 0)],
        ...[at(-0.12, 0), at(-0.145, 0.03), at(-0.145, 0.29), at(-0.13, 0.36), at(-0.08, 0.43), at(-0.055, 0.5), at(-0.055, 0.69)],
      ],
      width: 0.042,
    },
    { line: [at(-0.075, 0.69), at(0.075, 0.69)], width: 0.042 },
    // The foil and the label.
    { line: [at(-0.055, 0.53), at(0.055, 0.53)], width: 0.028 },
    { line: [at(-0.145, 0.27), at(0.145, 0.27)], width: 0.028 },
    { line: [at(-0.145, 0.1), at(0.145, 0.1)], width: 0.028 },
    // The cork on its way out, and the spray.
    { line: [at(-0.045, 0.83), at(-0.045, 0.91), at(-0.07, 0.915), at(-0.07, 0.985), at(0.07, 0.985), at(0.07, 0.915), at(0.045, 0.91), at(0.045, 0.83), at(-0.045, 0.83)], width: 0.032, weight: 1.3, part: 'cork' },
    { line: [at(-0.045, 0.74), at(-0.17, 0.87)], width: 0.028, part: 'drop1' },
    { line: [at(0.045, 0.74), at(0.17, 0.87)], width: 0.028, part: 'drop2' },
    { line: [at(0, 0.73), at(0, 0.78)], width: 0.028, part: 'drop1' },
    ...drops,
  ],
  motion: [
    { kind: 'bob', part: 'cork', seconds: 1.8, x: 0.018, y: 0.028 },
    { kind: 'signal', parts: ['drop1', 'drop2'], seconds: 1.6, low: 0.35 },
  ],
};
