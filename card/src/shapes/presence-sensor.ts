import type { Piece, Shape } from './shape';

/** Rings round the person, open at the top and the foot. */
const rings = [0.35, 0.47].flatMap((radius, i): Piece[] => [
  { arc: [0.5, 0.5, radius, -58, 58], width: 0.036, part: `ring${i + 1}` },
  { arc: [0.5, 0.5, radius, 122, 238], width: 0.036, part: `ring${i + 1}` },
]);

export const presenceSensor: Shape = {
  id: 'presence-sensor',
  label: 'Presence sensor',
  family: 'home',
  keywords: ['presence sensors', 'presence sensor', 'presence detected', 'presence detection', 'presence detector', 'occupancy detected', 'room is occupied', 'room is empty', 'someone is in the room', 'mmwave sensor', 'radar sensor'],
  outline: [
    { arc: [0.5, 0.69, 0.115, 0, 360], width: 0.045, weight: 1.2 },
    // The shoulders and chest.
    { line: [[0.3, 0.2], [0.3, 0.34], [0.34, 0.43], [0.42, 0.48], [0.58, 0.48], [0.66, 0.43], [0.7, 0.34], [0.7, 0.2], [0.3, 0.2]], width: 0.045, weight: 1.2 },
    ...rings,
  ],
  motion: { kind: 'signal', parts: ['ring1', 'ring2'], seconds: 2.4, low: 0.12 },
};
