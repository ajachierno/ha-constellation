import type { Piece, Shape, XY } from './shape';

const spike = (...line: XY[]): Piece => ({ line, width: 0.03 });

/** A mouth in the rock, with stone icicles in it. */
export const cave: Shape = {
  id: 'cave',
  label: 'Cave',
  family: 'travel',
  keywords: ['cave', 'caves', 'cavern', 'caverns', 'caving', 'stalactite', 'stalactites', 'stalagmite', 'stalagmites', 'spelunking'],
  except: ['cave in', 'caves in', 'caving in', 'cave to', 'man cave', 'cave and'],
  outline: [
    {
      line: [[0.03, 0.07], [0.06, 0.34], [0.15, 0.48], [0.2, 0.7], [0.35, 0.8], [0.45, 0.93], [0.62, 0.91], [0.73, 0.78], [0.84, 0.69], [0.87, 0.46], [0.95, 0.32], [0.97, 0.07]],
      width: 0.048,
    },
    { line: [[0.22, 0.07], [0.23, 0.36], [0.31, 0.56], [0.45, 0.67], [0.58, 0.66], [0.71, 0.54], [0.78, 0.34], [0.79, 0.07]], width: 0.044 },
    { line: [[0.03, 0.07], [0.97, 0.07]], width: 0.042 },
    // Hanging down, then standing up.
    spike([0.33, 0.57], [0.37, 0.4], [0.42, 0.63]),
    spike([0.45, 0.65], [0.5, 0.36], [0.56, 0.65]),
    spike([0.6, 0.62], [0.65, 0.42], [0.69, 0.54]),
    spike([0.32, 0.08], [0.37, 0.25], [0.42, 0.08]),
    spike([0.57, 0.08], [0.62, 0.2], [0.67, 0.08]),
    // Cracks in the rock.
    { line: [[0.13, 0.32], [0.16, 0.22], [0.12, 0.16]], width: 0.024 },
    { line: [[0.56, 0.83], [0.64, 0.77], [0.66, 0.7]], width: 0.024 },
    { line: [[0.87, 0.3], [0.86, 0.2]], width: 0.024 },
  ],
  motion: { kind: 'sway', seconds: 4.4, degrees: 16 },
};
