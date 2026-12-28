import { beforeEach, describe, expect, it } from 'vitest';
import { ENTER_S } from '../src/cues';
import {
  AFTER_SPEECH_S,
  AFTER_WORD_S,
  createSequence,
  DWELL_S,
  EXIT_S,
  GAP_S,
  MAX_HOLD_S,
  MIN_HOLD_S,
  MORPH_S,
  RETURN_S,
  STORY_S,
} from '../src/sequence';

let now = 0;
let sequence: ReturnType<typeof createSequence>;
/** Goes on by `seconds`, a frame at a time. */
function run(seconds: number): void {
  const end = now + seconds;
  while (now < end - 1e-9) {
    now = Math.min(end, now + 0.01);
    sequence.tick();
  }
}
/** A strong word for a shape. */
const say = (id: string) => sequence.cue(id, true);
const seen = () => [sequence.phase, sequence.shape];
/** Seconds until the phase is this one. */
function until(phase: string): number {
  const from = now;
  while (sequence.phase !== phase) {
    run(0.01);
    if (now - from > 60) throw new Error(`never ${phase}`);
  }
  return now - from;
}

beforeEach(() => {
  now = 100;
  sequence = createSequence(() => now);
});

describe('the order of shapes', () => {
  it('goes from the sphere into a shape, holds it, and goes back', () => {
    expect(seen()).toEqual(['sphere', null]);
    say('a');
    expect(seen()).toEqual(['entering', 'a']);
    expect(until('holding')).toBeCloseTo(ENTER_S, 1);
    // Five seconds from the word, not from when the shape formed.
    expect(until('exiting')).toBeCloseTo(AFTER_WORD_S - ENTER_S, 1);
    expect(sequence.shape).toBeNull();
    expect(until('sphere')).toBeCloseTo(EXIT_S, 1);
  });

  it('is held longer by the same word, without starting again', () => {
    say('a');
    run(4);
    const { turn } = sequence;
    say('a');
    say('a');
    expect(sequence.turn).toBe(turn);
    expect(until('exiting')).toBeCloseTo(AFTER_WORD_S, 1);
  });

  it('stays while the voice speaks and a little after', () => {
    sequence.setSpeaking(true);
    say('a');
    run(10);
    expect(sequence.phase).toBe('holding');
    sequence.setSpeaking(false);
    expect(until('exiting')).toBeCloseTo(AFTER_SPEECH_S, 1);
  });

  it('is never held past the cap', () => {
    sequence.setSpeaking(true);
    say('a');
    until('holding');
    let held = 0;
    while (sequence.phase === 'holding') {
      say('a');
      run(0.5);
      held += 0.5;
      expect(held).toBeLessThanOrEqual(MAX_HOLD_S + 0.5);
    }
    expect(held).toBeGreaterThanOrEqual(MAX_HOLD_S - 0.5);
  });

  it('holds a shape for the minimum even if its word was long ago', () => {
    say('a');
    until('holding');
    // Waits behind 'a', and has little of its five seconds left once it forms.
    say('b');
    until('morphing');
    expect(until('holding')).toBeCloseTo(MORPH_S, 1);
    expect(until('exiting')).toBeGreaterThanOrEqual(MIN_HOLD_S - 0.02);
  });

  it('keeps a new shape for the dwell, then goes straight to the newest one asked for', () => {
    say('a');
    until('holding');
    say('b');
    run(0.5);
    say('c');
    expect(seen()).toEqual(['holding', 'a']);
    expect(until('morphing')).toBeCloseTo(DWELL_S - 0.5, 1);
    expect(sequence.shape).toBe('c');
    until('holding');
    run(DWELL_S + 0.1);
    expect(seen()).toEqual(['holding', 'c']);
  });

  it('forgets the one waiting if the shape showing is asked for again', () => {
    say('a');
    until('holding');
    say('b');
    say('a');
    run(DWELL_S + 1);
    expect(seen()).toEqual(['holding', 'a']);
  });

  it('can forget the one waiting and keep the one showing', () => {
    say('a');
    say('b');
    sequence.dropWaiting();
    run(ENTER_S + DWELL_S + 0.5);
    expect(seen()).toEqual(['holding', 'a']);
  });

  it('morphs at once after the dwell', () => {
    say('a');
    run(ENTER_S + DWELL_S + 0.1);
    say('b');
    expect(seen()).toEqual(['morphing', 'b']);
  });

  it('lets a shape that is forming finish and stay, then goes to the newest one asked for', () => {
    say('a');
    run(0.4);
    say('b');
    run(0.3);
    say('c');
    expect(seen()).toEqual(['entering', 'a']);
    until('holding');
    expect(until('morphing')).toBeCloseTo(DWELL_S, 1);
    expect(sequence.shape).toBe('c');
    run(0.4);
    say('d');
    expect(seen()).toEqual(['morphing', 'c']);
    until('holding');
    expect(until('morphing')).toBeCloseTo(DWELL_S, 1);
    expect(sequence.shape).toBe('d');
  });

  it('forms every shape it starts, and holds it, while a new word comes every 300 ms', () => {
    let turn = 0;
    let formedAt: number | null = null;
    const held: number[] = [];
    for (let i = 0; i < 1000; i++) {
      if (i % 30 === 0) say(`shape ${i}`);
      run(0.01);
      if (sequence.turn !== turn) {
        // A new transition has begun, so the shape before it must have formed.
        if (turn > 0) {
          expect(formedAt).not.toBeNull();
          held.push(now - formedAt!);
        }
        turn = sequence.turn;
        formedAt = null;
      }
      if (sequence.phase === 'holding') formedAt ??= now;
    }
    expect(held.length).toBeGreaterThanOrEqual(3);
    expect(Math.min(...held)).toBeGreaterThanOrEqual(DWELL_S - 0.02);
  });

  it('turns back into another shape during an exit', () => {
    say('a');
    until('exiting');
    run(0.5);
    say('b');
    expect(seen()).toEqual(['entering', 'b']);
  });

  it.each(['entering', 'holding', 'morphing'])('leaves for the sphere when the call ends while %s', (phase) => {
    sequence.setSpeaking(true);
    say('a');
    if (phase !== 'entering') until('holding');
    if (phase === 'morphing') {
      say('b');
      until('morphing');
    }
    say('c');
    sequence.end();
    expect(seen()).toEqual(['exiting', null]);
    until('sphere');
    run(5);
    expect(sequence.phase).toBe('sphere');
  });

  it('does nothing at the end of a call with no shape', () => {
    sequence.end();
    expect(seen()).toEqual(['sphere', null]);
    expect(sequence.turn).toBe(0);
  });
});

describe('a scene', () => {
  const scenes: Record<string, { seconds: number; once?: boolean }> = { loop: { seconds: 6 }, long: { seconds: 9 }, once: { seconds: 4, once: true } };
  beforeEach(() => {
    sequence = createSequence(() => now, (id) => scenes[id], (id) => id === 'alarm');
  });

  it('that is told once leaves when it is over, whatever is being said', () => {
    sequence.setSpeaking(true);
    say('once');
    until('holding');
    run(2);
    say('once');
    expect(until('exiting')).toBeCloseTo(2, 1);
  });

  it('that starts again is held to its end', () => {
    say('loop');
    until('holding');
    expect(until('exiting')).toBeCloseTo(6, 1);
  });

  it('that starts again is held for longer while the voice speaks', () => {
    sequence.setSpeaking(true);
    say('loop');
    until('holding');
    run(10);
    expect(seen()).toEqual(['holding', 'loop']);
  });

  it.each([
    ['once', 4],
    ['loop', STORY_S],
    ['long', STORY_S],
  ])('tells its story before another shape takes its place: %s', (id, seconds) => {
    sequence.setSpeaking(true);
    say(id);
    until('holding');
    run(0.5);
    say('a');
    say('b');
    expect(until('morphing')).toBeCloseTo(seconds - 0.5, 1);
    expect(sequence.shape).toBe('b');
  });

  it('is broken into by a strong word for something wrong, after the usual dwell', () => {
    say('loop');
    until('holding');
    say('alarm');
    // Neither a later word nor the scene's own takes its turn away.
    say('a');
    say('loop');
    expect(until('morphing')).toBeCloseTo(DWELL_S, 1);
    expect(sequence.shape).toBe('alarm');
  });

  it('is not broken into by a weak word for something wrong', () => {
    sequence.setSpeaking(true);
    say('loop');
    until('holding');
    sequence.cue('alarm', false);
    run(8);
    expect(sequence.shape).toBe('loop');
  });
});

describe('pacing what the voice calls for', () => {
  it('does not bring the same shape back for a while, however strong the word', () => {
    say('a');
    until('sphere');
    say('a');
    run(RETURN_S - 0.5);
    say('a');
    expect(sequence.shape).toBeNull();
    run(0.6);
    say('a');
    expect(sequence.shape).toBe('a');
  });

  it('counts a shape that another took the place of as gone', () => {
    sequence.setSpeaking(true);
    say('a');
    until('holding');
    say('b');
    until('morphing');
    until('holding');
    run(3);
    say('a');
    run(1);
    expect(seen()).toEqual(['holding', 'b']);
  });

  it('starts a shape for a weak word only after a gap, and for a strong one at once', () => {
    sequence.cue('a', false);
    expect(sequence.shape).toBe('a');
    until('sphere');
    run(GAP_S - 0.5);
    sequence.cue('b', false);
    expect(sequence.shape).toBeNull();
    say('c');
    expect(sequence.shape).toBe('c');
    until('sphere');
    run(GAP_S + 0.1);
    sequence.cue('b', false);
    expect(sequence.shape).toBe('b');
  });

  it('keeps one shape waiting, the newest strong one, which a weak word cannot displace', () => {
    say('a');
    say('b');
    say('c');
    sequence.cue('d', false);
    // A weak word for the shape showing holds it for longer and leaves the one waiting alone.
    sequence.cue('a', false);
    until('morphing');
    expect(sequence.shape).toBe('c');
    until('sphere');
    expect(sequence.turn).toBe(3);
  });
});
