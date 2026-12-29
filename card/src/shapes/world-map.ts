import type { Piece, Shape, XY } from './shape';

/** The coasts, much simplified, as degrees east and north. */
const COASTS: Readonly<Record<string, readonly (readonly XY[])[]>> = {
  north: [
    [[-165, 65], [-155, 71], [-125, 70], [-95, 72], [-92, 60], [-80, 54], [-77, 63], [-62, 58], [-55, 50], [-68, 44], [-76, 36], [-81, 26], [-86, 30], [-97, 27], [-95, 18], [-83, 9], [-105, 20], [-117, 33], [-124, 46], [-135, 58], [-155, 58], [-165, 65]],
    [[-68, 78], [-30, 83], [-20, 73], [-43, 60], [-53, 68], [-68, 78]],
  ],
  south: [[[-78, 7], [-62, 10], [-50, 1], [-35, -7], [-40, -22], [-55, -35], [-67, -54], [-74, -48], [-71, -20], [-81, -5], [-78, 7]]],
  africa: [[[-6, 30], [10, 31], [30, 26], [43, 9], [51, 11], [40, -5], [35, -24], [27, -34], [18, -34], [12, -17], [9, 3], [-8, 5], [-17, 14], [-16, 22], [-6, 30]]],
  asia: [
    [[-9, 41], [-8, 46], [-3, 49], [8, 54], [6, 61], [15, 69], [28, 71], [60, 69], [75, 73], [105, 78], [140, 73], [178, 68], [163, 58], [140, 54], [135, 44], [127, 36], [121, 28], [109, 19], [104, 4], [98, 16], [90, 22], [79, 8], [72, 21], [58, 25], [48, 17], [37, 36], [27, 42], [14, 44], [3, 45], [-9, 41]],
  ],
  australia: [[[114, -22], [130, -12], [142, -11], [153, -27], [148, -38], [135, -32], [116, -35], [114, -22]]],
};

const coasts = Object.entries(COASTS).flatMap(([part, lands]) =>
  lands.map((land): Piece => ({
    line: land.map(([east, north]): XY => [0.5 + (east - 6) * 0.0027, 0.5 + (north - 14) * 0.0048]),
    width: 0.026,
    part,
  })),
);

export const worldMap: Shape = {
  id: 'world-map',
  label: 'World map',
  family: 'travel',
  keywords: ['world map', 'map of the world', 'world news', 'world events', 'international news', 'foreign policy', 'foreign countries', 'other countries', 'world leaders'],
  weak: ['international'],
  outline: coasts,
  motion: { kind: 'signal', parts: ['north', 'south', 'africa', 'asia', 'australia'], seconds: 5, low: 0.4 },
};
