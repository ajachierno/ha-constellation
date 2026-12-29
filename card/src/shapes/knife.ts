import type { Shape, XY } from './shape';

/** Lays a point of a level knife, its tip to the right, along the diagonal. */
const lay = ([x, y]: XY): XY => [0.5 + (x - y) * Math.SQRT1_2, 0.5 + (x + y) * Math.SQRT1_2];

export const knife: Shape = {
  id: 'knife',
  label: 'Kitchen knife',
  family: 'home',
  keywords: ['kitchen knife', 'kitchen knives', 'chef knife', "chef's knife", 'sharp knife', 'paring knife', 'bread knife', 'steak knife', 'steak knives', 'knife block', 'knife sharpener'],
  weak: ['knife', 'knives'],
  except: ['pocket knife', 'knife crime', 'utility knife', 'under the knife'],
  outline: [
    // The blade, its edge to the lower right.
    { line: ([[-0.12, 0.07], [0.38, 0.07], [0.52, 0.03], [0.62, -0.04], [0.5, -0.1], [0.34, -0.145], [0.14, -0.16], [-0.12, -0.16], [-0.12, 0.07]] as XY[]).map(lay), width: 0.042 },
    { line: ([[-0.04, -0.09], [0.16, -0.09], [0.36, -0.07]] as XY[]).map(lay), width: 0.018 },
    // The handle and its rivets.
    { line: ([[-0.12, 0.07], [-0.54, 0.07], [-0.6, 0.04], [-0.62, -0.03], [-0.58, -0.08], [-0.52, -0.07], [-0.44, -0.045], [-0.2, -0.045], [-0.12, -0.07]] as XY[]).map(lay), width: 0.042 },
    ...[-0.5, -0.36, -0.22].map((x) => {
      const [cx, cy] = lay([x, 0.012]);
      return { arc: [cx, cy, 0.013, 0, 360] as const, width: 0.02 };
    }),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 10 },
};
