import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const corner = (centre: XY, from: number): XY[] => [0, 22.5, 45, 67.5, 90].map((more) => around(centre, 0.14, from + more));
/** Round the box from the tail: along the bottom, up the right, over the top and down the left. */
const edge: XY[] = [
  [0.24, 0.3],
  [0.2, 0.06],
  [0.46, 0.3],
  ...corner([0.82, 0.44], 270),
  ...corner([0.82, 0.78], 0),
  ...corner([0.18, 0.78], 90),
  ...corner([0.18, 0.44], 180),
  [0.24, 0.3],
];
const dots = [0.28, 0.5, 0.72].map((x, i): Piece => ({ fill: disc(x, 0.61, 0.055), weight: 1.8, part: `dot${i + 1}` }));

export const speechBubble: Shape = {
  id: 'speech-bubble',
  label: 'Speech bubble',
  family: 'mail',
  keywords: ['chat', 'chats', 'chatting', 'conversation', 'conversations', 'comment', 'comments'],
  weak: ['talking', 'speaking'],
  except: ['no comment'],
  outline: [{ line: edge, width: 0.05 }, ...dots],
  motion: { kind: 'signal', parts: ['dot1', 'dot2', 'dot3'], seconds: 1.8, low: 0.2 },
};
