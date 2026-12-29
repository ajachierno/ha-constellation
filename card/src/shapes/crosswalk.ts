import type { Piece, Shape } from './shape';

const stripes = Array.from({ length: 5 }, (_, i): Piece => {
  const [low, high] = [0.04 + i * 0.19, 0.12 + i * 0.16];
  return {
    line: [[low, 0.04], [low + 0.12, 0.04], [high + 0.1, 0.26], [high, 0.26], [low, 0.04]],
    width: 0.028,
    part: `stripe${i}`,
  };
});

export const crosswalk: Shape = {
  id: 'crosswalk',
  label: 'Crosswalk',
  family: 'travel',
  keywords: ['crosswalk', 'crosswalks', 'zebra crossing', 'pedestrian crossing', 'pedestrian', 'pedestrians', 'cross the street', 'crossing the street', 'cross the road', 'crossing the road', 'jaywalking'],
  outline: [
    ...stripes,
    // Someone walking over.
    { arc: [0.53, 0.89, 0.075, 0, 360], width: 0.04 },
    { line: [[0.52, 0.78], [0.49, 0.56]], width: 0.06, weight: 1.3 },
    { line: [[0.49, 0.56], [0.6, 0.45], [0.63, 0.32]], width: 0.048 },
    { line: [[0.49, 0.56], [0.44, 0.43], [0.34, 0.33]], width: 0.048 },
    { line: [[0.52, 0.76], [0.62, 0.66], [0.71, 0.63]], width: 0.038 },
    { line: [[0.52, 0.76], [0.39, 0.69], [0.36, 0.57]], width: 0.038 },
  ],
  motion: { kind: 'signal', parts: stripes.map((_, i) => `stripe${i}`), seconds: 3, low: 0.3 },
};
