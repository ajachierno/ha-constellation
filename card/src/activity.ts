/**
 * How the sphere itself shows what is going on: ripples with a voice, and a
 * heartbeat while a reply is worked out. Only the maths, and none of it makes
 * anything new in a frame. All of it gives way to a shape and comes back once
 * the sphere has.
 */

/** The most the voice moves a point, as a share of its distance from the centre. */
export const VOICE_RIPPLE = 0.06;
/** The same for the user's own voice, which only draws points in. */
export const MIC_RIPPLE = 0.03;
/** Loudness, as the root mean square of the samples, that counts as full. */
export const VOICE_FULL = 0.16;
export const MIC_FULL = 0.08;
/** How fast the waves travel, in radians a second. */
const TRAVEL = 2.6;

/** The waves across the sphere: which way each goes, how many there are, its turns per turn of the phase, and its share. */
const WAVES = [
  { x: 0, y: 1, z: 0, many: 5, turns: 1, share: 0.4 },
  { x: 0.8, y: -0.36, z: 0.48, many: 6, turns: 2, share: 0.35 },
  { x: -0.6, y: -0.48, z: 0.64, many: 8, turns: 2, share: 0.25 },
] as const;
/** Rings from the outside in, for the user's voice. */
const RINGS = 9;

/** How far out a point is moved, as a share of its distance from the centre. The shader does the same. */
export function ripple(x: number, y: number, z: number, voice: number, mic: number, phase: number): number {
  const r = Math.max(Math.hypot(x, y, z), 0.0001);
  let sum = 0;
  for (const w of WAVES) sum += w.share * Math.sin(((x * w.x + y * w.y + z * w.z) / r) * w.many - phase * w.turns);
  return voice * sum - mic * (0.5 + 0.5 * Math.sin(r * RINGS + phase * 2));
}

const float = (n: number) => n.toFixed(4);
/** The same in GLSL, as `rippled(position)`. `ripple` is the voice's depth, the microphone's and the phase. */
export const RIPPLE_GLSL = `
  uniform vec3 ripple;
  vec3 rippled(vec3 p) {
    float r = max(length(p), 0.0001);
    vec3 n = p / r;
    float sum = ${WAVES.map((w) => `${float(w.share)} * sin(dot(n, vec3(${float(w.x)}, ${float(w.y)}, ${float(w.z)})) * ${float(w.many)} - ripple.z * ${float(w.turns)})`).join(' + ')};
    return p * (1.0 + ripple.x * sum - ripple.y * (0.5 + 0.5 * sin(r * ${float(RINGS)} + ripple.z * 2.0)));
  }`;

/** One double beat, in seconds: 50 a minute. */
export const BEAT_S = 1.2;
/** When each of the two starts, how long it lasts, and how strong it is. */
const BEATS = [
  { at: 0.05, seconds: 0.24, strength: 1 },
  { at: 0.35, seconds: 0.26, strength: 0.65 },
] as const;
/** How much larger and brighter the strongest beat makes the cloud. */
export const BEAT_SIZE = 0.035;
export const BEAT_LIGHT = 0.22;

/** How far through a beat the cloud is, from 0 to 1, `t` seconds after the first began. */
export function pulse(t: number): number {
  const into = t % BEAT_S;
  for (const { at, seconds, strength } of BEATS) {
    if (into > at && into < at + seconds) return strength * Math.sin((Math.PI * (into - at)) / seconds) ** 2;
  }
  return 0;
}

export type Now = {
  /** How loud each voice is now, or 0 when it is not to be shown. */
  voice: number;
  mic: number;
  /** A reply is being worked out. */
  thinking: boolean;
  /** There is no shape, and the sphere is whole. */
  free: boolean;
};

const toward = (from: number, to: number, rate: number, dt: number) => from + (to - from) * (1 - Math.exp(-rate * dt));

export function createActivity() {
  /** 1 on the sphere and 0 under a shape. */
  let gate = 1;
  /** Each loudness twice over: following it, then following that, so that neither jumps nor flickers. */
  const heard = { voice: 0, mic: 0 };
  const shown = { voice: 0, mic: 0 };
  let phase = 0;
  let heart = 0;
  let beating = 0;

  function follow(which: 'voice' | 'mic', level: number, dt: number): void {
    const to = Math.min(1, Math.max(0, level || 0));
    heard[which] = toward(heard[which], to, to > heard[which] ? 14 : 5, dt);
    shown[which] = toward(shown[which], heard[which], 14, dt);
    if (shown[which] < 0.0005 && to === 0) shown[which] = 0;
  }

  return {
    /** Moves on by `dt` seconds. */
    step(dt: number, now: Now): void {
      gate = toward(gate, now.free ? 1 : 0, now.free ? 2.5 : 7, dt);
      follow('voice', now.voice / VOICE_FULL, dt);
      follow('mic', now.mic / MIC_FULL, dt);
      phase = (phase + TRAVEL * dt) % (2 * Math.PI);

      if (now.thinking) {
        heart = toward(heart, 1, 6, dt);
        beating += dt;
      } else if (heart > 0) {
        // A beat already begun dies away, and the next thought starts from the first beat.
        heart = heart < 0.002 ? 0 : toward(heart, 0, 12, dt);
        beating = heart === 0 ? 0 : beating + dt;
      }
    },
    get voice() {
      return VOICE_RIPPLE * shown.voice * gate;
    },
    get mic() {
      return MIC_RIPPLE * shown.mic * gate;
    },
    /** How loud the voice is as shown, from 0 to 1, for the field around, which shapes do not stop. */
    get loud() {
      return shown.voice;
    },
    get phase() {
      return phase;
    },
    /** How far into a beat, from 0 to 1. */
    get beat() {
      return heart * gate * pulse(beating);
    },
  };
}
