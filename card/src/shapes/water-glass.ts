import type { Piece, Shape } from './shape';

const bubbles = ([[0.42, 0.24], [0.57, 0.34], [0.47, 0.47]] as const).map(([x, y], i): Piece => ({
  arc: [x, y, 0.03, 0, 360],
  width: 0.024,
  weight: 1.3,
  part: `bubble${i + 1}`,
}));

export const waterGlass: Shape = {
  id: 'water-glass',
  label: 'Glass of water',
  family: 'home',
  keywords: ['glass of water', 'glasses of water', 'drink water', 'drink some water', 'drinking water', 'hydrated', 'hydration', 'dehydrated', 'dehydration', 'thirsty', 'ice water', 'water intake'],
  outline: [
    { arc: [0.5, 0.89, 0.32, 0, 360], ry: 0.065, width: 0.038 },
    { line: [[0.18, 0.89], [0.27, 0.07], [0.73, 0.07], [0.82, 0.89]], width: 0.05 },
    // The water's surface.
    { arc: [0.5, 0.63, 0.29, 0, 360], ry: 0.05, width: 0.03 },
    ...bubbles,
  ],
  motion: { kind: 'fall', parts: ['bubble1', 'bubble2', 'bubble3'], seconds: 2.8, distance: -0.08 },
};
