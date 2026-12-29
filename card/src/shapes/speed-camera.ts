import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const speedCamera: Shape = {
  id: 'speed-camera',
  label: 'Speed camera',
  family: 'travel',
  keywords: ['speed camera', 'speed cameras', 'speed trap', 'speed traps', 'red light camera', 'red light cameras', 'traffic camera', 'traffic cameras', 'speed limit', 'speed limits', 'speeding'],
  except: ['speeding up'],
  outline: [
    { line: rounded(0.04, 0.5, 0.64, 0.88, 0.04), width: 0.045 },
    // The hood over the front.
    { line: [[0.02, 0.95], [0.72, 0.95]], width: 0.04 },
    { arc: [0.23, 0.69, 0.12, 0, 360], width: 0.035 },
    { fill: disc(0.23, 0.69, 0.045), weight: 1.2 },
    { line: rounded(0.42, 0.6, 0.57, 0.78, 0.02), width: 0.028 },
    // The post and its foot.
    { line: [[0.29, 0.49], [0.29, 0.04]], width: 0.03 },
    { line: [[0.39, 0.49], [0.39, 0.04]], width: 0.03 },
    { line: [[0.18, 0.04], [0.5, 0.04]], width: 0.045 },
    // The flash.
    { line: [[0.74, 0.69], [0.97, 0.69]], width: 0.035, part: 'flash' },
    { line: [[0.73, 0.79], [0.92, 0.89]], width: 0.035, part: 'flash' },
    { line: [[0.73, 0.59], [0.92, 0.49]], width: 0.035, part: 'flash' },
  ],
  motion: { kind: 'signal', parts: ['flash'], seconds: 2.2, low: 0.1 },
};
