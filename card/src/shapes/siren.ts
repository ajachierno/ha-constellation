import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const LAMP: XY = [0.5, 0.44];
const rays = [175, 132, 90, 48, 5].map((turn, i) => ({
  line: [around(LAMP, 0.33, turn), around(LAMP, 0.48, turn)],
  width: 0.055,
  weight: 1.6,
  part: `ray${i + 1}`,
})) satisfies Piece[];

export const siren: Shape = {
  id: 'siren',
  label: 'Siren',
  family: 'home',
  keywords: ['alarm', 'alarms', 'alarm panel', 'siren', 'armed', 'disarmed'],
  except: [
    ...['alarm clock', 'alarm clocks', 'set an alarm', 'set your alarm', 'set the alarm for', 'alarm for', 'alarms for'],
    ...['false alarm', 'false alarms', 'cause for alarm', 'armed with'],
  ],
  outline: [
    { line: rounded(0.2, 0.03, 0.8, 0.17, 0.04), width: 0.045 },
    { line: [[0.28, 0.18], [0.28, 0.44]], width: 0.045 },
    { line: [[0.72, 0.18], [0.72, 0.44]], width: 0.045 },
    { arc: [...LAMP, 0.22, 0, 180], width: 0.045 },
    { fill: disc(0.5, 0.42, 0.085), weight: 1.8 },
    { line: [[0.5, 0.33], [0.5, 0.18]], width: 0.05 },
    ...rays,
  ],
  motion: { kind: 'signal', parts: rays.map(({ part }) => part), seconds: 2.4, low: 0.15 },
};
