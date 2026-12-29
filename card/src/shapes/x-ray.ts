import { mirrored, rounded } from './draw';
import type { Shape, XY } from './shape';

/** One rib on the left: up from the spine, out, and round and down to its loose end. */
const rib = (y: number, reach: number): XY[] =>
  Array.from({ length: 15 }, (_, i): XY => {
    const angle = ((60 + i * 13) * Math.PI) / 180;
    return [0.47 - reach * 0.5 + reach * 0.5 * Math.cos(angle), y + 0.085 * Math.sin(angle)];
  });

export const xRay: Shape = {
  id: 'x-ray',
  label: 'X ray',
  family: 'data',
  keywords: ['x-ray', 'x-rays', 'xray', 'xrays', 'rib', 'ribs', 'rib cage', 'broken rib', 'broken bone', 'broken bones', 'fracture', 'fractured', 'radiology', 'mri', 'ct scan'],
  except: ['prime rib', 'spare ribs', 'short ribs', 'barbecue ribs', 'bbq ribs', 'baby back ribs', 'rib eye', 'rack of ribs'],
  outline: [
    // The film.
    { line: rounded(0.07, 0.03, 0.93, 0.97, 0.05), width: 0.044 },
    // The collar bones, the ribs and the spine.
    ...mirrored([[0.46, 0.8], [0.36, 0.85], [0.22, 0.83]], { width: 0.036 }),
    ...mirrored([[0.48, 0.72], ...rib(0.62, 0.24)], { width: 0.034 }),
    ...mirrored([[0.48, 0.53], ...rib(0.43, 0.3)], { width: 0.034 }),
    ...mirrored([[0.48, 0.34], ...rib(0.24, 0.32)], { width: 0.034 }),
    { line: [[0.5, 0.89], [0.5, 0.11]], width: 0.056, weight: 1.2 },
  ],
  motion: { kind: 'flash', seconds: 2.6, low: 0.45 },
};
