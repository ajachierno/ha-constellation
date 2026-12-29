/**
 * Where every point of the constellation is: on the turning sphere, in a shape,
 * or on the way between them. It knows nothing of three.js. Each change starts
 * from where the points are at that moment, and at the speed they already have.
 */
import { createSequence } from './sequence';
import { createMover, SCALE, type Mover } from './shapes/motion';
import { sample, seeded, type Shape } from './shapes/shape';

/** How far the sphere leans towards the viewer, in radians. A shape stands straight. */
export const TILT = 0.32;
/** Share of a transition over which the points set off, one after another. */
export const STAGGER = 0.35;
/** How far a path bends round the centre, in radians at its middle. */
export const SWIRL = 0.32;
/** How quickly movement left over from before a change dies away, in seconds. */
const COAST_S = 0.12;
/** After a gap this long the page was hidden, so a shape from before is out of date. */
export const AWAY_S = 1;
/** A frame longer than this moves things on by this much and no more. */
export const MAX_STEP_S = 0.05;

/** How strongly a shape's own lines show, against the sphere's. */
const SHAPE_LINKS = 0.8;
/** The lines go from one set of pairs to another only when they are fainter than this. */
export const UNSEEN = 0.003;

/** From 0 to 1 with no jump in speed or acceleration at either end. */
export const smooth = (t: number): number => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (t * 6 - 15) + 10));

/** Order that groups points in columns from left to right, each from the bottom up. */
function columns(count: number, x: (i: number) => number, y: (i: number) => number): number[] {
  const order = Array.from({ length: count }, (_, i) => i).sort((a, b) => x(a) - x(b));
  const size = Math.ceil(Math.sqrt(count));
  const out: number[] = [];
  for (let i = 0; i < count; i += size) out.push(...order.slice(i, i + size).sort((a, b) => y(a) - y(b)));
  return out;
}

/** An angle that glides to a target, setting off at the speed it already has. */
function createGlide(value: number) {
  let from = value;
  let start = 0;
  return {
    value,
    speed: 0,
    /** Takes the present value and speed as the start. */
    begin(): void {
      from = this.value;
      start = this.speed;
    },
    /** `share` of the way there. `coast` is how long the old speed still counts for. */
    toward(target: number, share: number, coast: number, dt: number): void {
      const base = from + start * coast;
      this.set(base + (target - base) * share, dt);
    },
    set(next: number, dt: number): void {
      this.speed = (next - this.value) / dt;
      this.value = next;
    },
  };
}

export function createConstellation(first: Float32Array, shapes: readonly Shape[]) {
  const homes = Float32Array.from(first);
  const count = homes.length / 3;
  const positions = Float32Array.from(homes);
  /**
   * Where the points were and how fast they were going when the transition began,
   * apart from the motion of the shape they are leaving, which winds down by itself.
   */
  const from = Float32Array.from(homes);
  const carried = new Float32Array(count * 3);
  /** How fast they are going now. */
  const speeds = new Float32Array(count * 3);
  const delays = new Float32Array(count);
  const jitter = Float32Array.from({ length: count }, seeded(7));
  const out = new Float64Array(3);
  const old = new Float64Array(3);

  // Points go to the matching side of a shape, so the cloud flows and does not scramble.
  let homeOrder = columns(count, (i) => homes[i * 3]!, (i) => homes[i * 3 + 1]!);
  /** Each shape's places, its movement, which of its places each point of the sphere takes, and its lines. */
  type Entry = { shape: Shape; places: Float32Array; mover: Mover; place: Uint32Array; pairs: Uint16Array };
  const known = new Map(shapes.map((shape) => [shape.id, shape]));
  const library = new Map<string, Entry>();
  /** Worked out when a shape is first wanted. It takes a few milliseconds. */
  function entryOf(id: string): Entry {
    const made = library.get(id);
    if (made) return made;
    const shape = known.get(id)!;
    const samples = sample(shape, count);
    const order = columns(count, (i) => samples.positions[i * 3]!, (i) => samples.positions[i * 3 + 1]!);
    const place = new Uint32Array(count);
    const point = new Uint16Array(count);
    order.forEach((spot, i) => {
      place[homeOrder[i]!] = spot;
      point[spot] = homeOrder[i]!;
    });
    const pairs = samples.links.map((spot) => point[spot]!);
    const entry = { shape, places: samples.positions, mover: createMover(shape.motion, samples), place, pairs };
    library.set(id, entry);
    return entry;
  }

  let time = 0;
  const sequence = createSequence(() => time, (id) => known.get(id)?.scene, (id) => known.get(id)?.urgent ?? false);
  let turn = 0;
  let resting = true;
  const yaw = createGlide(0);
  const tilt = createGlide(TILT);
  /** The way to face for a shape: the nearest whole turn. Null on the sphere. */
  let front: number | null = null;
  /** The shape being left, or null for the sphere. */
  let leaving: Entry | null = null;
  /** Seconds into the shape's own motion at the last frame, how fast that was running, and the frame's length. */
  let clock = 0;
  let clockSpeed = 0;
  let lastStep = MAX_STEP_S;
  /** The same for the shape being left, as the transition began. */
  let oldClock = 0;
  let oldSpeed = 0;
  let current: Entry | null = null;
  let links = 1;
  /** The shape whose lines are drawn, or null for the sphere's. */
  let linked: Entry | null = null;
  let light = 1;
  /** How bright each point is against the rest. */
  const glows = new Float32Array(count).fill(1);
  let glowing = false;

  /** Takes the present moment as the start of a transition. */
  function depart(): void {
    turn = sequence.turn;
    from.set(positions);
    carried.set(speeds);
    leaving = current;
    oldClock = clock;
    oldSpeed = clockSpeed;
    if (leaving) {
      set(leaving, clock, from, -1, positions);
      set(leaving, clock, carried, -1 / lastStep, speeds);
      set(leaving, clock - clockSpeed * lastStep, carried, 1 / lastStep, carried);
    }
    current = sequence.shape === null ? null : entryOf(sequence.shape);
    clock = clockSpeed = 0;
    resting = false;
    for (let i = 0; i < count; i++) {
      // A wave from the lower left to the upper right, a little ragged.
      const across = 0.5 + 0.3 * (from[i * 3]! + 0.5 * from[i * 3 + 1]!);
      delays[i] = Math.min(1, Math.max(0, across * 0.8 + jitter[i]! * 0.2)) * STAGGER;
    }
    tilt.begin();
    yaw.begin();
    if (sequence.shape === null) front = null;
    else front ??= Math.round(yaw.value / (2 * Math.PI)) * 2 * Math.PI;
  }

  /** Writes `base` plus `by` times where the shape's own motion has each point at `m` seconds. */
  function set(entry: Entry, m: number, to: Float32Array, by: number, base: Float32Array): void {
    entry.mover.at(m);
    for (let i = 0; i < count; i++) {
      entry.mover.place(entry.place[i]!, out);
      for (let axis = 0; axis < 3; axis++) to[i * 3 + axis] = base[i * 3 + axis]! + by * out[axis]!;
    }
  }

  /** How far through the latest transition this is: 1 at its end, and more after. */
  const progress = () => (time - sequence.since) / sequence.seconds;
  const coasting = () => COAST_S * (1 - Math.exp((sequence.since - time) / COAST_S));

  /** Moves every point. */
  function move(dt: number): void {
    if (!leaving) old.fill(0);
    const u = progress();
    const coast = coasting();
    const entry = current;
    // The shape's own motion starts at rest and is at full speed as the shape is complete.
    // That of the shape being left slows to rest over the same time.
    const x = Math.min(1, u);
    const gained = x * x * x - (x * x * x * x) / 2;
    const m = sequence.seconds * (gained + Math.max(0, u - 1));
    clockSpeed = (m - clock) / dt;
    clock = m;
    lastStep = dt;
    entry?.mover.at(m);
    const parting = u < 1 ? leaving : null;
    parting?.mover.at(oldClock + oldSpeed * sequence.seconds * (x - gained));
    for (let i = 0; i < count; i++) {
      const a = i * 3;
      if (entry) entry.mover.place(entry.place[i]!, out);
      else {
        out[0] = homes[a]!;
        out[1] = homes[a + 1]!;
        out[2] = homes[a + 2]!;
      }
      const t = (u - delays[i]!) / (1 - STAGGER);
      let px = out[0]!;
      let py = out[1]!;
      let pz = out[2]!;
      if (t < 1) {
        const share = smooth(t);
        parting?.mover.place(parting.place[i]!, old);
        const bx = old[0]! + from[a]! + carried[a]! * coast;
        const by = old[1]! + from[a + 1]! + carried[a + 1]! * coast;
        const bz = old[2]! + from[a + 2]! + carried[a + 2]! * coast;
        px = bx + (px - bx) * share;
        py = by + (py - by) * share;
        pz = bz + (pz - bz) * share;
        if (t > 0) {
          const bend = SWIRL * 16 * t * t * (1 - t) * (1 - t);
          const sx = px - py * bend;
          py += px * bend;
          px = sx;
        }
      }
      // How fast each point is going, in case the next change starts from here.
      speeds[a] = (px - positions[a]!) / dt;
      speeds[a + 1] = (py - positions[a + 1]!) / dt;
      speeds[a + 2] = (pz - positions[a + 2]!) / dt;
      positions[a] = px;
      positions[a + 1] = py;
      positions[a + 2] = pz;
    }
    tilt.toward(entry ? 0 : TILT, smooth(u), coast, dt);
  }

  /** Brings each point's own light towards what its shape gives it. */
  function shine(dt: number): void {
    const share = 1 - Math.exp(-10 * dt);
    glowing = false;
    for (let i = 0; i < count; i++) {
      const target = current ? current.mover.glow(current.place[i]!) : 1;
      glows[i]! += (target - glows[i]!) * share;
      if (glows[i]! < 0.998) glowing = true;
      else if (target === 1) glows[i] = 1;
    }
  }

  return {
    /** x, y and z of each point, before the turn. The same array throughout. */
    positions,
    /**
     * Moves on by `dt` seconds, or a little of that after a long gap. The sphere
     * turns at `spin` radians a second.
     */
    step(dt: number, spin: number): void {
      if (dt > AWAY_S) sequence.end();
      const s = Math.min(dt, MAX_STEP_S);
      if (!(s > 0)) return;
      sequence.tick();
      if (sequence.turn !== turn) depart();
      // The last frame of an exit can fall short of its end, so one more is made.
      const last = sequence.phase === 'sphere';
      time += s;
      if (!resting) {
        move(s);
        if (last) {
          resting = true;
          speeds.fill(0);
        }
      }

      // On the sphere, back to its own turning from whatever speed this had.
      if (front === null) yaw.set(yaw.value + (spin + (yaw.speed - spin) * Math.exp(-5 * s)) * s, s);
      else yaw.toward(front, smooth(progress()), coasting(), s);

      // The old lines fade out, and the new ones fade in once most points are near their places.
      if (links < UNSEEN) linked = current;
      const settled = linked === current && progress() > 0.6;
      const target = resting || settled ? (linked === null ? 1 : SHAPE_LINKS) : 0;
      links += (target - links) * (1 - Math.exp((target ? -4 : -10) * s));
      const before = leaving ? leaving.mover.light() : 1;
      const glow = before + ((current ? current.mover.light() : 1) - before) * smooth(progress());
      light += (glow - light) * (1 - Math.exp(-6 * s));
      if (current || glowing) shine(s);
    },
    /**
     * For a picture with no motion in it, in place of `step`: puts a shape in place at once, just as it is
     * drawn, or the sphere with null.
     */
    place(id: string | null): void {
      if (id !== null && !known.has(id)) return;
      current = linked = id === null ? null : entryOf(id);
      if (current) {
        for (let i = 0; i < count; i++) {
          const spot = current.place[i]! * 3;
          positions[i * 3] = (current.places[spot]! - 0.5) * SCALE;
          positions[i * 3 + 1] = (current.places[spot + 1]! - 0.5) * SCALE;
          positions[i * 3 + 2] = current.places[spot + 2]! * SCALE;
        }
      } else positions.set(homes);
      yaw.value = 0;
      tilt.value = current ? 0 : TILT;
      links = current ? SHAPE_LINKS : 1;
    },
    /**
     * Gives the sphere other places for its points. A shape that is showing stays as it is, and leaves for
     * the new places.
     */
    setHomes(next: Float32Array): void {
      homes.set(next);
      homeOrder = columns(count, (i) => homes[i * 3]!, (i) => homes[i * 3 + 1]!);
      // Which place of a shape each point takes depends on where it comes from.
      library.clear();
      if (!current && resting) positions.set(homes);
    },
    /** The voice has said a word for a shape. Whether it forms is up to the pacing. */
    cue(id: string, strong: boolean): void {
      if (known.has(id)) sequence.cue(id, strong);
    },
    setSpeaking: sequence.setSpeaking,
    dropWaiting: sequence.dropWaiting,
    end: sequence.end,
    /** The sphere is complete and its points are still. */
    get resting() {
      return resting && sequence.phase === 'sphere';
    },
    get phase() {
      return sequence.phase;
    },
    get shape() {
      return sequence.shape;
    },
    /** The shape's own colour, or null for the look's. */
    get tint() {
      return current?.shape.tint ?? null;
    },
    /** Turn about the vertical axis, then lean towards the viewer. */
    get yaw() {
      return yaw.value;
    },
    get tilt() {
      return tilt.value;
    },
    /** How much the lines between points show. */
    get links() {
      return links;
    },
    /**
     * The pairs of points those lines join, or null for the sphere's. Always another array when they are
     * others, which they become only while no line can be seen.
     */
    get pairs() {
      return linked?.pairs ?? null;
    },
    /** How bright each point is against the rest, up to 1. The same array throughout. */
    glows,
    get light() {
      return light;
    },
  };
}
