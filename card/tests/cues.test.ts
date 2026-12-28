import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createCues, ENTER_S, heardAt, MOST_CUES, nextRate, RATE_SHARE, setsOffAt, START_RATE } from '../src/cues';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

function make() {
  const from = Date.now();
  const now = () => (Date.now() - from) / 1000;
  const shown: { what: string; at: number }[] = [];
  const cues = createCues<string>({ now, show: (what) => shown.push({ what, at: now() }) });
  let next = 0;
  return {
    cues,
    shown,
    now,
    names: () => shown.map(({ what }) => what),
    /** Sound that follows on from what is queued, as the player does it. */
    sound(seconds: number): void {
      next = Math.max(next, now());
      cues.sound(next, seconds);
      next += seconds;
    },
    run: (seconds: number) => void vi.advanceTimersByTime(seconds * 1000),
  };
}

describe('working out when a word is heard', () => {
  it('goes by how far into the reply it is, and never past the end of the sound', () => {
    expect(heardAt(600, 15, 0, null)).toBe(40);
    expect(heardAt(600, 15, 7, null)).toBe(47);
    expect(heardAt(600, 15, 7, 30)).toBe(30);
  });

  it('sets a shape off early enough to have formed, but not before the reply', () => {
    expect(setsOffAt(40, 0)).toBeCloseTo(40 - ENTER_S);
    expect(setsOffAt(10.2, 10)).toBe(10);
  });

  it('moves the rate towards what a reply measured, within limits, and ignores short ones', () => {
    expect(nextRate(15, 200, 10)).toBeCloseTo(15 + 5 * RATE_SHARE);
    expect(nextRate(15, 39, 3)).toBe(15);
    expect(nextRate(15, 400, 1.9)).toBe(15);
    let [slow, fast] = [15, 15];
    for (let i = 0; i < 100; i++) {
      slow = nextRate(slow, 40, 60);
      fast = nextRate(fast, 5000, 10);
    }
    expect(slow).toBeCloseTo(9);
    expect(fast).toBeCloseTo(24);
  });
});

describe('timing shapes to the voice', () => {
  it('shows a word 600 characters in about 40 s into the reply, not at 4 s', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 600);
    sound(60);
    run(38);
    expect(shown).toEqual([]);
    run(10);
    expect(shown).toHaveLength(1);
    expect(shown[0]!.at + ENTER_S).toBeCloseTo(600 / START_RATE, 1);
  });

  it('waits for the first sound, then shows a word near the start at once', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 3);
    run(5);
    expect(shown).toEqual([]);
    sound(1);
    expect(shown).toEqual([{ what: 'a', at: 5 }]);
  });

  it('does not show a word before its reply starts, when another is still being heard', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    sound(6);
    cues.complete(80);
    cues.begin();
    sound(4);
    cues.add('b', 2);
    run(20);
    expect(shown[0]!.at).toBeCloseTo(6, 1);
  });

  it('spreads out words that arrive in one burst', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    for (const at of [300, 0, 150]) cues.add(String(at), at);
    sound(30);
    run(30);
    expect(shown.map(({ what }) => what)).toEqual(['0', '150', '300']);
    expect(shown[1]!.at).toBeCloseTo(10 - ENTER_S, 1);
    expect(shown[2]!.at).toBeCloseTo(20 - ENTER_S, 1);
  });

  it('goes by the reply’s own speed as soon as the whole of it has arrived', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 200);
    sound(5);
    // 400 characters in 20 seconds, though the last of the sound comes after the text.
    cues.complete(400);
    sound(15);
    cues.finish();
    run(30);
    expect(shown[0]!.at).toBeCloseTo(200 / 20 - ENTER_S, 1);
  });

  it('shows a word by the end of the reply, even when it is spoken faster than expected', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 38);
    sound(1.5);
    cues.complete(39);
    cues.finish();
    run(10);
    expect(shown[0]!.at).toBeCloseTo(1.5 - ENTER_S, 1);
  });

  it('allows for sound that ran dry in the middle of a reply', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 150);
    sound(5);
    run(8);
    sound(10);
    run(20);
    // Three seconds of silence after the fifth.
    expect(shown[0]!.at).toBeCloseTo(13 - ENTER_S, 1);
  });

  it('keeps the times of one reply when the next follows straight on, and counts the next from its own start', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('first', 135);
    cues.add('beyond the end', 600);
    sound(10);
    cues.complete(150);
    cues.begin();
    cues.add('second', 75);
    sound(10);
    run(30);
    expect(shown.map(({ what }) => what)).toEqual(['first', 'beyond the end', 'second']);
    expect(shown[0]!.at).toBeCloseTo(9 - ENTER_S, 1);
    expect(shown[1]!.at).toBeCloseTo(10 - ENTER_S, 1);
    expect(shown[2]!.at).toBeCloseTo(15 - ENTER_S, 1);
  });

  it('learns the rate from each complete reply for the next', () => {
    const { cues, sound } = make();
    expect(cues.rate).toBe(START_RATE);
    cues.begin();
    sound(20);
    cues.complete(400);
    cues.begin();
    expect(cues.rate).toBeCloseTo(15 + 5 * RATE_SHARE);
    // Cut off, so its length means nothing.
    sound(20);
    cues.clear();
    cues.complete(20_000);
    cues.begin();
    expect(cues.rate).toBeCloseTo(15 + 5 * RATE_SHARE);
  });

  it('learns from each reply in turn-taking, where the user speaks after every one', () => {
    const { cues, sound, run } = make();
    // The text and the end of the sound come in either order, well before it has all been heard.
    for (const [first, second] of [['complete', 'finish'], ['finish', 'complete']] as const) {
      const before = cues.rate;
      cues.begin();
      cues.text(400);
      sound(20);
      cues[first](400);
      cues[second](400);
      const after = before + (20 - before) * RATE_SHARE;
      expect(cues.rate).toBeCloseTo(after);
      run(25);
      // The user speaks, and the next reply begins: neither counts it again.
      cues.clear();
      expect(cues.rate).toBeCloseTo(after);
    }
    cues.begin();
    expect(cues.rate).toBeCloseTo(15 + 5 * (1 - (1 - RATE_SHARE) ** 2));
  });

  it('learns from the part that was heard when the user cuts in, if there is enough of it', () => {
    const heard = (seconds: number, chars: number, received: number) => {
      const { cues, sound, run } = make();
      cues.begin();
      cues.text(chars);
      sound(received);
      run(seconds);
      cues.clear();
      return cues.rate;
    };
    expect(heard(5, 200, 10)).toBeCloseTo(15 + 5 * RATE_SHARE);
    // Under 2 seconds, or under 40 characters.
    expect(heard(1.9, 200, 10)).toBe(START_RATE);
    expect(heard(2.1, 90, 9)).toBe(START_RATE);
    // All of the text and a tenth of the sound say nothing about the voice.
    expect(heard(5, 1500, 10)).toBe(START_RATE);
  });

  it('does not take the sound so far for the whole reply when the text is complete first', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 500);
    cues.text(600);
    sound(10);
    cues.complete(600);
    run(9);
    expect(shown).toEqual([]);
    sound(15);
    run(11);
    sound(15);
    expect(shown).toEqual([]);
    // 600 characters in 40 seconds, so the word is heard at 33.3.
    cues.finish();
    run(20);
    expect(shown).toHaveLength(1);
    expect(shown[0]!.at).toBeCloseTo(500 / 15 - ENTER_S, 1);
  });

  it('drops everything when the reply is cut off, and takes no more of it', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 100);
    sound(20);
    run(1);
    cues.clear();
    cues.add('b', 110);
    sound(5);
    expect(cues.between).toBe(true);
    run(60);
    expect(shown).toEqual([]);
    cues.begin();
    cues.add('c', 0);
    sound(5);
    run(1);
    expect(shown).toHaveLength(1);
  });

  it('drops the words of a reply that never made a sound', () => {
    const { cues, shown, sound, run } = make();
    cues.begin();
    cues.add('a', 5);
    cues.complete(40);
    cues.begin();
    sound(20);
    run(30);
    expect(shown).toEqual([]);
  });

  it('keeps a limited number waiting', () => {
    const { cues, names, sound, run } = make();
    cues.begin();
    for (let i = 0; i < 1000; i++) cues.add(String(i), i);
    sound(100);
    run(100);
    expect(names()).toHaveLength(MOST_CUES);
  });
});
