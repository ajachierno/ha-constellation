import type { Piece, Shape, XY } from './shape';

const [X, Y] = [0.38, 0.47];
/** Wound from the inside out, to leave at the foot. */
const coil = Array.from({ length: 121 }, (_, i): XY => {
  const angle = (-90 + (120 - i) * 9) * (Math.PI / 180);
  const radius = 0.13 + (i / 120) * 0.23;
  return [X + radius * Math.cos(angle), Y + radius * Math.sin(angle)];
});
const spray = ([[-0.09, 0.2], [0, 0.23], [0.09, 0.2]] as const).map(([dx, dy], i): Piece => ({
  line: [[0.86 + dx * 0.4, 0.7 + dy * 0.2], [0.86 + dx, 0.7 + dy]],
  width: 0.026,
  part: `spray${i + 1}`,
}));

export const hose: Shape = {
  id: 'hose',
  label: 'Garden hose',
  family: 'home',
  keywords: ['hose', 'hoses', 'garden hose', 'watering the garden', 'water the garden', 'water the plants'],
  outline: [
    { line: coil, width: 0.045, weight: 1.1 },
    { line: [[0.38, 0.11], [0.76, 0.11]], width: 0.045 },
    { arc: [0.76, 0.21, 0.1, -90, 0], width: 0.045 },
    { line: [[0.86, 0.21], [0.86, 0.42]], width: 0.045 },
    // The nozzle.
    { line: [[0.81, 0.42], [0.91, 0.42], [0.89, 0.58], [0.93, 0.66], [0.79, 0.66], [0.83, 0.58], [0.81, 0.42]], width: 0.032 },
    ...spray,
 ],
  motion: { kind: 'signal', parts: ['spray1', 'spray2', 'spray3'], seconds: 1.8, low: 0.2 },
};
