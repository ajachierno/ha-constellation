import type { Piece, Shape, XY } from './shape';

const COUNT = 6;
/** The bones of a back seen from behind, wider and heavier on the way down. */
const bones = Array.from({ length: COUNT }, (_, i): Piece[] => {
  const y = 0.92 - i * 0.137;
  const half = 0.1 + i * 0.009;
  const part = `bone${i + 1}`;
  const at = (across: number, up: number): XY => [0.5 + across, y + up];
  return [
    {
      line: [
        at(-half, 0.044), at(half, 0.044), at(half - 0.022, 0), at(half, -0.044), at(-half, -0.044), at(-half + 0.022, 0), at(-half, 0.044),
      ],
      width: 0.036,
      part,
    },
    // The wings to each side.
    { line: [at(-half + 0.022, 0), at(-half - 0.07, 0.02), at(-half - 0.14, -0.02)], width: 0.042, part },
    { line: [at(half - 0.022, 0), at(half + 0.07, 0.02), at(half + 0.14, -0.02)], width: 0.042, part },
  ];
});

export const spine: Shape = {
  id: 'spine',
  label: 'Spine',
  family: 'data',
  keywords: ['spine', 'spinal', 'vertebrae', 'back pain', 'lower back pain', 'your posture', 'good posture', 'chiropractor', 'sciatica', 'slipped disc'],
  except: ['spine of the book'],
  outline: [
    ...bones.flat(),
    // The tail.
    { line: [[0.36, 0.15], [0.64, 0.15], [0.57, 0.07], [0.5, 0.02], [0.43, 0.07], [0.36, 0.15]], width: 0.036 },
  ],
  motion: { kind: 'signal', parts: bones.map((_, i) => `bone${i + 1}`), seconds: 3.2, low: 0.35 },
};
