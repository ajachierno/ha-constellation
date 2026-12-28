import type { Piece, Shape } from './shape';

const [LEFT, STEP, EAVES] = [0.05, 0.18, 0.62];
const folds = [0, 1, 2, 3, 4].map((i): Piece => ({ arc: [LEFT + STEP * (i + 0.5), EAVES, STEP / 2, 180, 360], width: 0.034, weight: 1.2 }));
/** The stripes of the awning fan out from the top. */
const stripes = [1, 2, 3, 4].map((i): Piece => ({ line: [[0.14 + 0.144 * i, 0.9], [LEFT + STEP * i, EAVES]], width: 0.024 }));

export const store: Shape = {
  id: 'store',
  label: 'Store',
  family: 'travel',
  keywords: ['store', 'stores', 'grocery store', 'supermarket', 'shop', 'shops'],
  except: ['app store', 'play store', 'store it in', 'store them in', 'in store for', 'add-on store', 'shop vac'],
  outline: [
    { line: [[LEFT, EAVES], [0.14, 0.9], [0.86, 0.9], [0.95, EAVES], [LEFT, EAVES]], width: 0.04 },
    ...folds,
    ...stripes,
    { line: [[0.11, 0.52], [0.11, 0.06], [0.89, 0.06], [0.89, 0.52]], width: 0.042 },
    { line: [[0.59, 0.06], [0.59, 0.42], [0.79, 0.42], [0.79, 0.06]], width: 0.032 },
    { line: [[0.64, 0.22], [0.64, 0.27]], width: 0.03, weight: 1.6 },
    { line: [[0.2, 0.18], [0.2, 0.42], [0.49, 0.42], [0.49, 0.18], [0.2, 0.18]], width: 0.03 },
 ],
  motion: { kind: 'sway', seconds: 6, degrees: 32 },
  depth: 0.14,
};
