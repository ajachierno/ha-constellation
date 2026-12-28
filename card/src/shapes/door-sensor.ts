import { disc } from './draw';
import type { Act, Marks } from './marks';
import type { Shape } from './shape';

const LOOP = 4.4;
/** How much wider the door looks shut than as it is drawn, half open. */
const SHUT = 1.5;
const swing = (open: number, shut: number): Marks => [[0.4, open], [1.5, shut], [2.6, shut], [3.9, open]];
const door: Act = { wide: swing(1, SHUT), pivot: [0.17, 0.5] };

export const doorSensor: Shape = {
  id: 'door-sensor',
  label: 'Door sensor',
  family: 'home',
  keywords: ['door sensor', 'door sensors', 'window sensor', 'window sensors', 'contact sensor', 'contact sensors', 'door is open', 'door is closed', 'door opened'],
  outline: [
    { line: [[0.11, 0.03], [0.11, 0.96], [0.73, 0.96], [0.73, 0.03]], width: 0.05 },
    // The door, hinged on the left, whose far edge is further off and so shorter.
    { line: [[0.17, 0.04], [0.17, 0.9], [0.52, 0.8], [0.52, 0.14], [0.17, 0.04]], width: 0.035, part: 'door' },
    { fill: disc(0.46, 0.46, 0.03), weight: 2.2, part: 'door' },
    // The sensor's two halves: a magnet on the door, and the rest on the frame, which lights as they meet.
    { fill: [[0.44, 0.66], [0.5, 0.66], [0.5, 0.78], [0.44, 0.78]], weight: 2.4, part: 'door' },
    { fill: [[0.8, 0.62], [0.9, 0.62], [0.9, 0.84], [0.8, 0.84]], weight: 2, part: 'sensor' },
  ],
  motion: { kind: 'acts', seconds: LOOP, acts: { door, sensor: { glow: swing(0.3, 1) } } },
};
