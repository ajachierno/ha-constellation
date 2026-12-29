import type { Shape, XY } from './shape';

/** A band that zigzags across the bauble, bowed as if it went round it. */
const zigzag: XY[] = Array.from({ length: 13 }, (_, i): XY => {
  const x = 0.152 + (i / 12) * 0.696;
  return [x, 0.38 - 0.05 * Math.sin((i / 12) * Math.PI) + (i % 2 ? 0.05 : -0.02)];
});

export const ornament: Shape = {
  id: 'ornament',
  label: 'Tree ornament',
  family: 'home',
  keywords: ['ornaments', 'ornament', 'christmas ornament', 'christmas ornaments', 'tree ornament', 'tree ornaments', 'bauble', 'baubles'],
  outline: [
    { arc: [0.5, 0.41, 0.38, 0, 360], width: 0.045 },
    // The cap, and the ring it hangs by.
    { line: [[0.42, 0.78], [0.42, 0.86], [0.58, 0.86], [0.58, 0.78]], width: 0.036 },
    { arc: [0.5, 0.92, 0.055, 0, 360], width: 0.026 },
    { arc: [0.5, 0.52, 0.363, 180, 360], ry: 0.05, width: 0.026 },
    { line: zigzag, width: 0.03 },
    { arc: [0.5, 0.27, 0.352, 180, 360], ry: 0.05, width: 0.026 },
    // Light on the glass.
    { arc: [0.5, 0.41, 0.28, 115, 150], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
