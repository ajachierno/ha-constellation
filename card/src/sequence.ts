/**
 * Which shape the constellation is showing or moving to, and for how long.
 * All times are in seconds on the clock passed in. No drawing here.
 */
import { ENTER_S } from './cues';

export const EXIT_S = 1.3;
export const MORPH_S = 0.9;
/** The shortest a shape is held once it has formed. */
export const MIN_HOLD_S = 2.5;
/** The longest, however often its words come up. */
export const MAX_HOLD_S = 20;
/** How long a shape stays after the last word that called for it. */
export const AFTER_WORD_S = 5;
/** How long it stays after the voice stops. */
export const AFTER_SPEECH_S = 1.5;
/** How long a formed shape stays before another may take its place. */
export const DWELL_S = 1.5;
/** The longest that a scene keeps another shape waiting for its story to be told. */
export const STORY_S = 6;
/** How long after a shape has gone before the voice may bring the same one back. */
export const RETURN_S = 20;
/** How long after any shape has gone before a weak word may bring one. */
export const GAP_S = 6;

export type Phase = 'sphere' | 'entering' | 'holding' | 'morphing' | 'exiting';

/** How long a scene's story takes, and whether the scene leaves when it is over. */
type Scene = { seconds: number; once?: boolean };

export function createSequence(
  now: () => number,
  sceneOf: (id: string) => Scene | undefined = () => undefined,
  /** Whether a strong word for a shape may break into a scene. */
  isUrgent: (id: string) => boolean = () => false,
) {
  let phase: Phase = 'sphere';
  let shape: string | null = null;
  /** The transition under way, or the last one. `turn` goes up with each. */
  let turn = 0;
  let since = 0;
  let seconds = 0;
  /** When the shape finished forming. */
  let formed = 0;
  let asked = -Infinity;
  /** When the voice last stopped. Null while it is speaking. */
  let stopped: number | null = -Infinity;
  /** The newest shape asked for while the one showing could not yet be replaced. */
  let waiting: string | null = null;
  /** The one waiting may break into a scene, as a failure or an outage, and nothing less may take its place. */
  let urgent = false;
  /** When each shape was last gone from view, and when any was. */
  const gone = new Map<string, number>();
  let lastGone = -Infinity;

  function begin(next: Phase, id: string | null, length: number): void {
    if (shape !== null) gone.set(shape, (lastGone = now() + length));
    phase = next;
    shape = id;
    waitFor(null);
    since = now();
    seconds = length;
    turn += 1;
  }

  function waitFor(id: string | null, pressing = false): void {
    waiting = id;
    urgent = pressing;
  }

  /** When the shape showing may be replaced: a scene once its story is told, unless what comes next is pressing. */
  function freeAt(pressing: boolean): number {
    const story = pressing ? 0 : Math.min(STORY_S, sceneOf(shape!)?.seconds ?? 0);
    return formed + Math.max(DWELL_S, story);
  }

  function ask(id: string, pressing: boolean): void {
    if (urgent && !pressing) return;
    asked = now();
    if (phase === 'sphere' || phase === 'exiting') begin('entering', id, ENTER_S);
    else if (phase === 'holding' && now() >= freeAt(pressing)) begin('morphing', id, MORPH_S);
    // A shape on its way in always finishes and stays a while, or a run of words would never form one.
    else waitFor(id, pressing);
  }

  function holdsUntil(): number {
    const scene = sceneOf(shape!);
    if (scene?.once) return formed + scene.seconds;
    return Math.min(
      formed + MAX_HOLD_S,
      Math.max(formed + (scene?.seconds ?? MIN_HOLD_S), asked + AFTER_WORD_S, stopped === null ? Infinity : stopped + AFTER_SPEECH_S),
    );
  }

  function end(): void {
    waitFor(null);
    if (shape !== null) begin('exiting', null, EXIT_S);
  }

  return {
    /**
     * The voice has said a word for a shape. A strong word may replace what is showing,
     * and a weak one only starts a shape when there has been none for a while.
     */
    cue(id: string, strong: boolean): void {
      if (id === shape) {
        asked = now();
        if (strong && !urgent) waitFor(null);
        return;
      }
      if (now() < (gone.get(id) ?? -Infinity) + RETURN_S) return;
      if (!strong && (shape !== null || now() < lastGone + GAP_S)) return;
      ask(id, strong && isUrgent(id));
    },
    setSpeaking(speaking: boolean): void {
      if (speaking) stopped = null;
      else stopped ??= now();
    },
    /** Forgets a shape that is waiting its turn. The one showing stays. */
    dropWaiting: (): void => waitFor(null),
    /** Sends any shape back to the sphere now. */
    end,
    /** Moves on whatever is due. Call once a frame, before reading the rest. */
    tick(): void {
      const t = now();
      if (phase !== 'sphere' && phase !== 'holding' && t >= since + seconds) {
        formed = since + seconds;
        phase = phase === 'exiting' ? 'sphere' : 'holding';
      }
      if (phase !== 'holding') return;
      if (waiting !== null) {
        if (t >= freeAt(urgent)) begin('morphing', waiting, MORPH_S);
      } else if (t >= holdsUntil()) end();
    },
    get phase() {
      return phase;
    },
    /** The shape showing or on its way in, or null. */
    get shape() {
      return shape;
    },
    get turn() {
      return turn;
    },
    get since() {
      return since;
    },
    get seconds() {
      return seconds;
    },
  };
}
