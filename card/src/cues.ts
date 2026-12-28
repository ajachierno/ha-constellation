/**
 * Shows each shape when its word is heard. The words of a reply arrive well
 * before their sound has played, so a word's time is worked out from how far
 * into the reply it is. All times are in seconds on the playback clock.
 */

/** How long a shape takes to form. */
export const ENTER_S = 1.1;

/** Characters of transcript spoken in a second, until replies have been measured. */
export const START_RATE = 15;
const SLOWEST = 9;
const FASTEST = 24;
/** How far one measured reply moves the running average. */
export const RATE_SHARE = 0.3;
/** A reply shorter than either of these says too little about how fast the voice is. */
const ENOUGH_CHARS = 40;
const ENOUGH_S = 2;
/** Words waiting at once. More than this are not taken. */
export const MOST_CUES = 100;
/** The shortest wait before looking again, in case the playback clock stands still. */
const LOOK_AGAIN_MS = 20;

/** The rate one reply was spoken at, or null if it is too short to tell. */
export function measuredRate(chars: number, seconds: number): number | null {
  if (chars < ENOUGH_CHARS || seconds < ENOUGH_S) return null;
  return Math.min(FASTEST, Math.max(SLOWEST, chars / seconds));
}

/** The running average after a reply of this length. */
export function nextRate(rate: number, chars: number, seconds: number): number {
  const measured = measuredRate(chars, seconds);
  return measured === null ? rate : rate + (measured - rate) * RATE_SHARE;
}

/** When the character at `at` of a reply is heard. `end` is null until the last of its sound has arrived. */
export function heardAt(at: number, rate: number, start: number, end: number | null): number {
  const due = start + at / rate;
  return end === null ? due : Math.min(due, end);
}

/** When a shape must set off to have formed by `heard`, but not before the reply starts. */
export const setsOffAt = (heard: number, start: number): number => Math.max(start, heard - ENTER_S);

type Reply = {
  /** When its first sound is heard, or null before any has arrived. */
  start: number | null;
  /** Seconds of sound so far. */
  seconds: number;
  /** Characters of text so far. */
  text: number;
  /** Characters in the whole reply, or null while more may come. */
  chars: number | null;
  /** All of its sound has arrived. */
  done: boolean;
  /** The rate has been updated from it. */
  learned: boolean;
};

export function createCues<T>(deps: {
  /** The playback clock. */
  now: () => number;
  show: (what: T) => void;
}) {
  let rate = START_RATE;
  let reply: Reply | null = null;
  let waiting: { what: T; at: number; reply: Reply }[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;

  function showAt(cue: { at: number; reply: Reply }): number {
    const { start, seconds, chars, done } = cue.reply;
    if (start === null) return Infinity;
    // Once all of a reply is here, its own length and sound say how fast it is spoken and when it ends.
    // Before that, the sound so far says neither: the text can be complete long before the sound is.
    const own = done && chars !== null ? measuredRate(chars, seconds) : null;
    return setsOffAt(heardAt(cue.at, own ?? rate, start, done ? start + seconds : null), start);
  }

  function learn(from: Reply, chars: number, seconds: number): void {
    if (from.learned) return;
    from.learned = true;
    rate = nextRate(rate, chars, seconds);
  }

  /** Learns from a reply as soon as all of its text and sound are here. */
  function settle(): void {
    if (reply?.done && reply.chars !== null) learn(reply, reply.chars, reply.seconds);
    plan();
  }

  /** Learns from a reply that is being dropped before it was all here, from the part that was heard. */
  function learnHeard(from: Reply): void {
    const { start, seconds, text } = from;
    if (start === null) return;
    const heard = Math.min(deps.now() - start, seconds);
    const pace = text / seconds;
    // Text and sound arrive side by side. When one is far ahead of the other, they do not say how fast the voice is.
    if (heard > 0 && pace >= SLOWEST && pace <= FASTEST) learn(from, pace * heard, heard);
  }

  /** Shows what is due and waits for the next. */
  function plan(): void {
    clearTimeout(timer);
    const now = deps.now() + 1e-6;
    const due = waiting.filter((cue) => showAt(cue) <= now);
    waiting = waiting.filter((cue) => !due.includes(cue));
    for (const { what } of due.sort((a, b) => showAt(a) - showAt(b))) deps.show(what);
    const next = Math.min(...waiting.map(showAt));
    if (next < Infinity) timer = setTimeout(plan, Math.max(LOOK_AGAIN_MS, (next - now) * 1000));
  }

  function begin(): void {
    const last = reply;
    if (last) {
      // Nothing more of it is coming, even if nobody said so.
      last.done = true;
      settle();
      if (last.start === null) waiting = waiting.filter((cue) => cue.reply !== last);
    }
    reply = { start: null, seconds: 0, text: 0, chars: null, done: false, learned: false };
    plan();
  }

  return {
    /**
     * A new reply has begun. Words of the one before that are still to be heard keep
     * their times, and none is later than its last sound, so none runs into this one.
     */
    begin,
    /** Whether text that arrives now belongs to a reply that has yet to begin. */
    get between() {
      return !reply || reply.chars !== null;
    },
    /** A piece of the reply's sound, `seconds` long, will start at `at`. */
    sound(at: number, seconds: number): void {
      // Left over from a reply that was cut off.
      if (!reply) return;
      // The same each time, unless the sound ran dry and the rest of the reply is late.
      reply.start = at - reply.seconds;
      reply.seconds += seconds;
      plan();
    },
    /** Another piece of the reply's text, this many characters long. */
    text(chars: number): void {
      if (reply) reply.text += chars;
    },
    /** The word at character `at` of this reply calls for something. */
    add(what: T, at: number): void {
      if (!reply || waiting.length >= MOST_CUES) return;
      waiting.push({ what, at, reply });
      plan();
    },
    /** The text is complete, at this many characters. Some of the sound may still be on its way. */
    complete(chars: number): void {
      if (!reply) return;
      reply.chars = chars;
      settle();
    },
    /** All of the reply's sound has arrived. */
    finish(): void {
      if (!reply) return;
      reply.done = true;
      settle();
    },
    /** The user has spoken, or the call is over: drops everything that has not been shown. */
    clear(): void {
      if (reply) learnHeard(reply);
      clearTimeout(timer);
      waiting = [];
      reply = null;
    },
    get rate() {
      return rate;
    },
  };
}
