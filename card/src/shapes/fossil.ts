import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MID: XY = [0.59, 0.43];
/** An ammonite's shell: how far out it is after so many degrees of its two and a half turns. */
const out = (turn: number) => 0.045 * 2.55 ** (turn / 360);
const END = 900;
const at = (turn: number, far = out(turn)): XY => around(MID, far, turn);

export const fossil: Shape = {
  id: 'fossil',
  label: 'Fossil',
  family: 'data',
  keywords: ['fossil', 'fossils', 'ammonite', 'ammonites', 'trilobite', 'paleontology', 'paleontologist', 'paleontologists', 'prehistoric', 'archaeology'],
  except: ['fossil fuel', 'fossil fuels'],
  outline: [
    { line: Array.from({ length: 101 }, (_, i) => at((i / 100) * END)), width: 0.042 },
    // The mouth of the shell.
    { line: [at(END), at(END - 360)], width: 0.04 },
    // The ribs across the outer turn.
    ...Array.from({ length: 14 }, (_, i): Piece => {
      const turn = END - 24 - i * 24;
      const [inner, outer] = [out(turn - 360), out(turn)];
      return { line: [at(turn, outer), at(turn - 5, inner + (outer - inner) * 0.35)], width: 0.024 };
    }),
  ],
  motion: { kind: 'rock', seconds: 5, degrees: 10 },
};
