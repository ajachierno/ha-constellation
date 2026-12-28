import { disc } from './draw';
import type { Shape } from './shape';

/** The three-pronged sign printed beside a USB port. */
export const usb: Shape = {
  id: 'usb',
  label: 'Usb',
  family: 'data',
  keywords: ['usb', 'usb stick', 'usb port', 'usb cable', 'usb drive', 'flash drives', 'thumb drive', 'dongle'],
  outline: [
    { arc: [0.5, 0.13, 0.09, 0, 360], width: 0.045 },
    { fill: disc(0.5, 0.13, 0.05) },
    { line: [[0.5, 0.22], [0.5, 0.8]], width: 0.05 },
    { line: [[0.5, 0.97], [0.4, 0.8], [0.6, 0.8], [0.5, 0.97]], width: 0.04 },
    { line: [[0.5, 0.28], [0.24, 0.43], [0.24, 0.56]], width: 0.045 },
    { arc: [0.24, 0.63, 0.07, 0, 360], width: 0.04 },
    { line: [[0.5, 0.38], [0.76, 0.52], [0.76, 0.64]], width: 0.045 },
    { line: [[0.69, 0.64], [0.83, 0.64], [0.83, 0.78], [0.69, 0.78], [0.69, 0.64]], width: 0.04 },
  ],
  motion: { kind: 'pulse', seconds: 2.8, amount: 0.05 },
};
