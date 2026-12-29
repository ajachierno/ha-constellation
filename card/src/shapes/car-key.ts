import { rounded } from './draw';
import type { Shape } from './shape';

export const carKey: Shape = {
  id: 'car-key',
  label: 'Car key fob',
  family: 'travel',
  keywords: ['car keys', 'car key', 'key fob', 'key fobs', 'car remote', 'remote start', 'keyless entry', 'lock the car', 'unlock the car', 'car is locked', 'car is unlocked'],
  outline: [
    { line: rounded(0.31, 0.03, 0.69, 0.7, 0.12), width: 0.045 },
    // The loop and the ring through it.
    { line: [[0.43, 0.71], [0.43, 0.78], [0.57, 0.78], [0.57, 0.71]], width: 0.03 },
    { arc: [0.5, 0.87, 0.1, 0, 360], width: 0.025 },
    // The lock button.
    { line: rounded(0.44, 0.48, 0.56, 0.56, 0.01), width: 0.028 },
    { arc: [0.5, 0.56, 0.04, 180, 0], ry: 0.06, width: 0.02 },
    { line: [[0.38, 0.43], [0.62, 0.43]], width: 0.018 },
    // The unlock button.
    { line: rounded(0.44, 0.27, 0.56, 0.35, 0.01), width: 0.028 },
    { line: [[0.46, 0.35], [0.46, 0.38], [0.44, 0.4], [0.4, 0.4], [0.38, 0.375]], width: 0.02 },
    { line: [[0.38, 0.22], [0.62, 0.22]], width: 0.018 },
    // The panic button.
    { arc: [0.5, 0.135, 0.04, 0, 360], width: 0.028 },
    { arc: [0.5, 0.36, 0.32, -32, 32], width: 0.032, part: 'near' },
    { arc: [0.5, 0.36, 0.32, 148, 212], width: 0.032, part: 'near' },
    { arc: [0.5, 0.36, 0.42, -32, 32], width: 0.032, part: 'far' },
    { arc: [0.5, 0.36, 0.42, 148, 212], width: 0.032, part: 'far' },
  ],
  motion: { kind: 'signal', parts: ['near', 'far'], seconds: 2.2, low: 0.15 },
};
