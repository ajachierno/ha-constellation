/** The motions, as functions of time that move one point at a time. */
import { glide } from './marks';
import type { Motion, Samples } from './shape';

/** How much of the sphere's radius one unit of a drawing covers. */
export const SCALE = 1.7;

export type Mover = {
  /** Works out this moment, `m` seconds in. Call before `place`. */
  at(m: number): void;
  /** Writes where point `i` is now to `out`, on the scale of the sphere. */
  place(i: number, out: Float64Array): void;
  /** How bright the shape is now, up to 1. */
  light(): number;
  /** How bright point `i` is now against the rest of the shape, up to 1. */
  glow(i: number): number;
};

/** One motion's part in that: `place` changes what is in `out`. */
type Step = Pick<Mover, 'at' | 'place'> & Partial<Pick<Mover, 'light' | 'glow'>>;

const TURN = Math.PI * 2;
const rise = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};
/** From 0 up to 1 and back, once per `seconds`. */
const wave = (m: number, seconds: number) => (1 - Math.cos((m / seconds) * TURN)) / 2;

/** The lowest a bar gets, as a share of its height. */
const STUB = 0.18;
/** How long a turn over takes, in seconds. */
const FLIP_S = 1.6;
/** The share of a fall that goes on getting back to the top, unseen. */
const RETURN = 0.3;
/** Steps in the line a pen follows. */
const PATH = 256;
/** Times the line is smoothed. */
const CORNER = 120;
/** How gradually a point leaves the pen, as a share of the whole line. */
const SOFT = 0.12;

export function createMover(motion: Motion | readonly Motion[], samples: Samples): Mover {
  const steps = ('kind' in motion ? [motion] : motion).map((each) => createStep(each, samples));
  const lights = steps.filter((step) => step.light);
  const glows = steps.filter((step) => step.glow);
  const { positions } = samples;
  return {
    at: (m) => {
      for (const step of steps) step.at(m);
    },
    place: (i, out) => {
      out[0] = (positions[i * 3]! - 0.5) * SCALE;
      out[1] = (positions[i * 3 + 1]! - 0.5) * SCALE;
      out[2] = positions[i * 3 + 2]! * SCALE;
      for (const step of steps) step.place(i, out);
    },
    light: () => {
      let light = 1;
      for (const step of lights) light *= step.light!();
      return light;
    },
    glow: (i) => {
      let glow = 1;
      for (const step of glows) glow *= step.glow!(i);
      return glow;
    },
  };
}

function createStep(motion: Motion, { centres, along, part, parts }: Samples): Step {
  const count = along.length;
  /** Whether point `i` is on the part named, or true if none is. */
  const on = (name: string | undefined) => {
    const which = name === undefined ? -1 : parts.indexOf(name);
    return (i: number) => which < 0 || part[i] === which;
  };
  let cos = 1;
  let sin = 0;
  const aim = (angle: number): void => {
    cos = Math.cos(angle);
    sin = Math.sin(angle);
  };
  const aboutVertical = (_: number, out: Float64Array): void => {
    const x = out[0]!;
    out[0] = x * cos + out[2]! * sin;
    out[2] = out[2]! * cos - x * sin;
  };
  const inPlane = (_: number, out: Float64Array): void => {
    const x = out[0]!;
    out[0] = x * cos - out[1]! * sin;
    out[1] = x * sin + out[1]! * cos;
  };
  const swing = (m: number, seconds: number, degrees: number) =>
    aim(Math.sin((m / seconds) * TURN) * degrees * (Math.PI / 180));

  switch (motion.kind) {
    case 'sway':
      return { at: (m) => swing(m, motion.seconds, motion.degrees), place: aboutVertical };
    case 'rock':
      return { at: (m) => swing(m, motion.seconds, motion.degrees), place: inPlane };
    case 'hands': {
      const pivots = parts.map((name) => motion.pivots?.[name] ?? motion.pivot);
      const px = pivots.map(([x]) => (x - 0.5) * SCALE);
      const py = pivots.map(([, y]) => (y - 0.5) * SCALE);
      const seconds = parts.map((name) => motion.turns[name] ?? 0);
      const c = new Float64Array(parts.length).fill(1);
      const s = new Float64Array(parts.length);
      return {
        at: (m) => {
          for (let p = 0; p < seconds.length; p++) {
            if (!seconds[p]) continue;
            c[p] = Math.cos((m / seconds[p]!) * TURN);
            s[p] = -Math.sin((m / seconds[p]!) * TURN);
          }
        },
        place: (i, out) => {
          const p = part[i]!;
          const dx = out[0]! - px[p]!;
          const dy = out[1]! - py[p]!;
          out[0] = px[p]! + dx * c[p]! - dy * s[p]!;
          out[1] = py[p]! + dx * s[p]! + dy * c[p]!;
        },
      };
    }
    case 'flap': {
      const moving = parts.indexOf(motion.part);
      const hinge = (motion.hinge - 0.5) * SCALE;
      return {
        at: (m) => aim(wave(m, motion.seconds) * motion.degrees * (Math.PI / 180)),
        place: (i, out) => {
          if (part[i] !== moving) return;
          const dy = out[1]! - hinge;
          out[1] = hinge + dy * cos + out[2]! * sin;
          out[2] = out[2]! * cos - dy * sin;
        },
      };
    }
    case 'pulse': {
      let size = 1;
      const mine = on(motion.part);
      const [cx, cy] = (motion.centre ?? [0.5, 0.5]).map((v) => (v - 0.5) * SCALE) as [number, number];
      return {
        at: (m) => {
          size = 1 + Math.sin((m / motion.seconds) * TURN) * motion.amount;
        },
        place: (i, out) => {
          if (!mine(i)) return;
          out[0] = cx + (out[0]! - cx) * size;
          out[1] = cy + (out[1]! - cy) * size;
          out[2]! *= size;
        },
      };
    }
    case 'grow': {
      const base = (motion.base - 0.5) * SCALE;
      const order = parts.map((name) => motion.parts.indexOf(name));
      const height = new Float64Array(parts.length).fill(1);
      // The first half goes on rising, one bar at a time, and the last sixth on sinking.
      const each = 0.5 / motion.parts.length;
      return {
        at: (m) => {
          const t = (m / motion.seconds) % 1;
          const left = 1 - rise((t - 5 / 6) * 6);
          for (let p = 0; p < order.length; p++) {
            if (order[p]! < 0) continue;
            height[p] = STUB + (1 - STUB) * rise((t - order[p]! * each) / (each * 1.5)) * left;
          }
        },
        place: (i, out) => {
          out[1] = base + (out[1]! - base) * height[part[i]!]!;
        },
      };
    }
    case 'draw': {
      // Points ahead of the pen ride along at its tip, and slow to a stop as it passes their place.
      const order = Array.from(along, (_, i) => i).sort((a, b) => along[a]! - along[b]!);
      const lineX = new Float32Array(PATH + 1);
      const lineY = new Float32Array(PATH + 1);
      for (let k = 0, o = 0; k <= PATH; k++) {
        while (o < count - 2 && along[order[o + 1]!]! < k / PATH) o += 1;
        const a = order[o]!;
        const b = order[o + 1]!;
        const t = Math.min(1, Math.max(0, (k / PATH - along[a]!) / (along[b]! - along[a]!)));
        lineX[k] = centres[a * 2]! + (centres[b * 2]! - centres[a * 2]!) * t;
        lineY[k] = centres[a * 2 + 1]! + (centres[b * 2 + 1]! - centres[a * 2 + 1]!) * t;
      }
      // Rounds the corners, which a point would otherwise turn within one frame.
      for (const line of [lineX, lineY]) {
        for (let pass = 0; pass < CORNER; pass++) {
          for (let k = 1, last = line[0]!; k < PATH; k++) {
            const here = line[k]!;
            line[k] = (last + 2 * here + line[k + 1]!) / 4;
            last = here;
          }
        }
      }
      const spot = (line: Float32Array, at: number): number => {
        const k = Math.min(1, Math.max(0, at)) * PATH;
        const low = Math.min(PATH - 1, Math.floor(k));
        return line[low]! + (line[low + 1]! - line[low]!) * (k - low);
      };
      let pen = 0;
      return {
        at: (m) => {
          const t = (m / motion.seconds) % 1;
          // Goes far enough past the end that the last points settle too.
          pen = (1 + SOFT) * rise(t / 0.36) * (1 - rise((t - 0.78) / 0.22));
        },
        place: (i, out) => {
          const gap = SOFT - Math.abs(along[i]! - pen);
          const reached = Math.min(along[i]!, pen) - (gap > 0 ? (gap * gap) / (4 * SOFT) : 0);
          if (reached >= along[i]!) return;
          out[0]! += (spot(lineX, reached) - spot(lineX, along[i]!)) * SCALE;
          out[1]! += (spot(lineY, reached) - spot(lineY, along[i]!)) * SCALE;
        },
      };
    }
    case 'flash': {
      let light = 1;
      return {
        at: (m) => {
          light = 1 - wave(m, motion.seconds) * (1 - motion.low);
        },
        place: () => {},
        light: () => light,
      };
    }
    case 'bob':
    case 'shift': {
      const mine = on(motion.part);
      const [dx, dy] = [(motion.x ?? 0) * SCALE, (motion.y ?? 0) * SCALE];
      const share =
        motion.kind === 'bob'
          ? (m: number) => Math.sin((m / motion.seconds) * TURN)
          : (m: number) => wave(m, motion.seconds);
      let now = 0;
      return {
        at: (m) => {
          now = share(m);
        },
        place: (i, out) => {
          if (!mine(i)) return;
          out[0]! += dx * now;
          out[1]! += dy * now;
        },
      };
    }
    case 'flip':
      return {
        at: (m) => {
          const turns = Math.floor(m / motion.seconds);
          const t = m - turns * motion.seconds - (motion.seconds - FLIP_S);
          aim(-Math.PI * (turns + rise(t / FLIP_S)));
        },
        place: inPlane,
      };
    case 'signal': {
      const order = parts.map((name) => motion.parts.indexOf(name));
      const glow = new Float64Array(parts.length).fill(1);
      // One slot each, and one with none lit.
      const slots = motion.parts.length + 1;
      return {
        at: (m) => {
          const t = ((m / motion.seconds) % 1) * slots;
          for (let p = 0; p < order.length; p++) {
            if (order[p]! < 0) continue;
            // Lit for its slot, and rising and falling over half of the ones beside it.
            const off = Math.abs(((t - order[p]! - 0.5 + slots * 1.5) % slots) - slots / 2);
            glow[p] = motion.low + (1 - motion.low) * (1 - rise((off - 0.3) / 0.6));
          }
        },
        place: () => {},
        glow: (i) => glow[part[i]!]!,
      };
    }
    case 'fall': {
      const order = parts.map((name) => motion.parts.indexOf(name));
      const down = new Float64Array(parts.length);
      const glow = new Float64Array(parts.length).fill(1);
      return {
        at: (m) => {
          for (let p = 0; p < order.length; p++) {
            if (order[p]! < 0) continue;
            // From the drawn place at the start, each a little later than the last.
            const t = Math.max(0, m / motion.seconds - order[p]! / motion.parts.length) % 1;
            const fallen = Math.min(1, t / (1 - RETURN));
            const back = rise((t - (1 - RETURN)) / RETURN);
            down[p] = motion.distance * SCALE * fallen * fallen * (1 - back);
            glow[p] = fallen < 1 ? 1 - rise((fallen - 0.6) / 0.4) : rise((back - 0.6) / 0.4);
          }
        },
        place: (i, out) => {
          out[1]! -= down[part[i]!]!;
        },
        glow: (i) => glow[part[i]!]!,
      };
    }
    case 'acts': {
      const acts = parts.map((name) => motion.acts[name] ?? {});
      const px = acts.map(({ pivot }) => ((pivot?.[0] ?? 0.5) - 0.5) * SCALE);
      const py = acts.map(({ pivot }) => ((pivot?.[1] ?? 0.5) - 0.5) * SCALE);
      /** One thing about every part, as it is now. */
      const follow = (what: 'x' | 'y' | 'turn' | 'wide' | 'high' | 'glow', rest: number, by = 1) => {
        const paths = acts.map((act) => act[what] && glide(act[what]));
        const now = new Float64Array(parts.length).fill(rest);
        const at = (t: number): void => {
          for (let p = 0; p < now.length; p++) if (paths[p]) now[p] = paths[p]!(t) * by;
        };
        return { now, at };
      };
      const x = follow('x', 0, SCALE);
      const y = follow('y', 0, SCALE);
      const turn = follow('turn', 0, Math.PI / 180);
      const wide = follow('wide', 1);
      const high = follow('high', 1);
      const glow = follow('glow', 1);
      const all = [x, y, turn, wide, high, glow];
      return {
        at: (m) => {
          const t = motion.once ? m : m % motion.seconds;
          for (const each of all) each.at(t);
        },
        place: (i, out) => {
          const p = part[i]!;
          const dx = (out[0]! - px[p]!) * wide.now[p]!;
          const dy = (out[1]! - py[p]!) * high.now[p]!;
          const c = Math.cos(turn.now[p]!);
          const s = Math.sin(turn.now[p]!);
          out[0] = px[p]! + dx * c - dy * s + x.now[p]!;
          out[1] = py[p]! + dx * s + dy * c + y.now[p]!;
          out[2]! *= wide.now[p]!;
        },
        glow: (i) => glow.now[part[i]!]!,
      };
    }
  }
}
