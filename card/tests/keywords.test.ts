import { describe, expect, it } from 'vitest';
import { createMatcher, type Said, type Word } from '../src/keywords';

const word = (id: string, keywords: string[], more: Partial<Word> = {}): Word => ({ id, keywords, ...more });

/** A few things about a house, enough to try the matcher on ordinary speech. */
const HOUSE: Word[] = [
  word('house', ['house', 'roof']),
  word('bulb', ['lamp', 'porch light']),
  word('clock', ['time', 'schedule']),
  word('envelope', ['email', 'letter', 'mail in']),
  word('lock', ['lock', 'front door lock']),
  word('fan', ['ceiling fan']),
];

/** What a reply that arrives in these pieces calls for. */
function hear(...pieces: string[]): string[] {
  const matcher = createMatcher(HOUSE);
  return [...pieces.flatMap((piece) => matcher.push(piece)), ...matcher.flush()].map(({ id }) => id);
}

const strengths = (shapes: readonly Word[], text: string) => {
  const matcher = createMatcher(shapes);
  return [...matcher.push(text), ...matcher.flush()].map(({ id, strong }) => `${id} ${strong ? 'strong' : 'weak'}`);
};

describe('finding keywords', () => {
  it('counts a weak word only with another of the same shape in the last twelve', () => {
    const shapes = [word('a', ['alpha'], { weak: ['one', 'two'] }), word('b', ['beta'], { weak: ['three'] })];
    const filler = (n: number) => 'so '.repeat(n);
    expect(strengths(shapes, 'one and one again')).toEqual([]);
    expect(strengths(shapes, 'one three')).toEqual([]);
    expect(strengths(shapes, 'one and two')).toEqual(['a weak']);
    expect(strengths(shapes, 'two and alpha')).toEqual(['a strong']);
    expect(strengths(shapes, `alpha ${filler(11)}one`)).toEqual(['a strong', 'a weak']);
    expect(strengths(shapes, `alpha ${filler(12)}one`)).toEqual(['a strong']);
    // Not from one reply to the next.
    const matcher = createMatcher(shapes);
    matcher.push('one ');
    matcher.flush();
    expect(matcher.push('two ')).toEqual([]);
  });

  it('ignores the words after a no to the end of the clause, which then back up nothing either', () => {
    const shapes = [word('a', ['alpha'], { weak: ['one'] })];
    for (const no of ['no', 'Not', 'never', 'without', 'zero', '0', "isn't", 'wasn’t', "aren't", "weren't", "didn't", "don't"]) {
      expect(strengths(shapes, `${no} alpha`)).toEqual([]);
      expect(strengths(shapes, `${no} of the alpha`)).toEqual([]);
      expect(strengths(shapes, `${no} beta, gamma, and not much more of the alpha or alpha`)).toEqual([]);
      for (const end of ['.', ';', '!', '?', ' -', ' —', ', but', ' however', ', although', ' except', ', 3']) {
        expect(strengths(shapes, `${no} beta${end} alpha`)).toEqual(['a strong']);
      }
      // Alone before a comma, it is about something else.
      expect(strengths(shapes, `${no}, alpha`)).toEqual(['a strong']);
      expect(strengths(shapes, `so ${no}, alpha`)).toEqual([]);
    }
    expect(strengths(shapes, 'no problem, alpha')).toEqual(['a strong']);
    expect(strengths(shapes, 'not 1,200 alpha, or half-hearted alpha')).toEqual([]);
    expect(strengths(shapes, 'no alpha here for this one')).toEqual([]);
  });

  it('knows every contraction of not, whatever its apostrophe, and the words that say as much', () => {
    const shapes = [word('a', ['alpha'])];
    const verbs = 'is are was were do does did has have had ca could wo would sha should must might need'.split(' ');
    for (const verb of verbs) {
      for (const apostrophe of ["'", '’', '‘', 'ʼ', '`', '']) {
        expect(strengths(shapes, `it ${verb}n${apostrophe}t show any alpha`)).toEqual([]);
      }
    }
    for (const no of ['cannot', 'can not', 'was unable to', 'failed to find', 'is free of', 'is clear of', 'hardly', 'barely', 'rarely', 'no longer', 'nor']) {
      expect(strengths(shapes, `it ${no} the alpha`)).toEqual([]);
      expect(strengths(shapes, `it ${no} it. The alpha`)).toEqual(['a strong']);
    }
    // These only look like one.
    for (const other of ['want', 'went', 'can', 'count', 'free', 'clear', 'unable', 'failed to', 'recent', 'important']) {
      expect(strengths(shapes, `it ${other} the alpha`)).toEqual(['a strong']);
    }
  });

  it('counts a word after a no if its shape asks for that', () => {
    expect(strengths([word('a', ['sure'], { evenAfterNo: true })], 'I am not sure')).toEqual(['a strong']);
  });

  it('keeps a word that follows a number with a zero in it', () => {
    for (const speech of ['The device at 192.0.2.5 alpha', 'It took 0.5 seconds and the alpha']) {
      expect(strengths([word('a', ['alpha'])], speech)).toEqual(['a strong']);
    }
  });

  it('takes the longest phrase, waiting to see whether there is one', () => {
    const shapes = [word('a', ['jam', 'alpha'], { except: ['alpha male', 'in order to'] }), word('b', ['alpha beta', 'order'])];
    expect(strengths(shapes, 'alpha beta')).toEqual(['b strong']);
    expect(strengths(shapes, 'alpha gamma')).toEqual(['a strong']);
    expect(strengths(shapes, 'alpha')).toEqual(['a strong']);
    expect(strengths(shapes, 'alpha male')).toEqual([]);
    expect(strengths(shapes, 'in order to jam, order alpha')).toEqual(['a strong', 'b strong', 'a strong']);
    const matcher = createMatcher(shapes);
    expect(matcher.push('alpha ')).toEqual([]);
    expect(matcher.push('gamma ')).toEqual([{ id: 'a', at: 0, strong: true }]);
  });

  it('finds a keyword whatever the capitals', () => {
    for (const { id, keywords } of HOUSE) {
      for (const said of keywords) {
        expect(hear(`so, ${said}. `)).toEqual([id]);
        expect(hear(said.toUpperCase())).toEqual([id]);
      }
    }
  });

  it('looks past a possessive', () => {
    expect(hear("the house's paint")).toEqual(['house']);
    expect(hear('the lamp’s shade')).toEqual(['bulb']);
  });

  it.each(['sometimes', 'timer', 'greenhouse', 'emailing', 'locksmith'])('does not find a word inside %s', (longer) => {
    expect(hear(`${longer} `)).toEqual([]);
  });

  it('joins a word split between pieces, and waits to see where it ends', () => {
    expect(hear('the sche', 'dule', ' is')).toEqual(['clock']);
    expect(hear('some', 'time', 's it')).toEqual([]);
    expect(hear('time', 'r')).toEqual([]);
    const matcher = createMatcher(HOUSE);
    expect(matcher.push('all the email')).toEqual([]);
    expect(matcher.push(' you')).toEqual([{ id: 'envelope', at: 8, strong: true }]);
    expect(matcher.push(' have')).toEqual([]);
    expect(matcher.push(' about the lock')).toEqual([]);
    expect(matcher.flush()).toEqual([{ id: 'lock', at: 33, strong: true }]);
  });

  it('finds every one in a piece, in order, and says where in the reply each starts', () => {
    const matcher = createMatcher(HOUSE);
    expect(matcher.push('Hello. Your email, the ')).toEqual([{ id: 'envelope', at: 12, strong: true }]);
    expect(matcher.push('house and your porch ')).toEqual([{ id: 'house', at: 23, strong: true }]);
    // A phrase is where its first word is.
    expect(matcher.push('light ')).toEqual([{ id: 'bulb', at: 38, strong: true }]);
    matcher.flush();
    expect(matcher.push('lamp ')).toEqual([{ id: 'bulb', at: 0, strong: true }]);
  });

  it('does not join the end of one reply to the next, or words from before it was cut off', () => {
    const matcher = createMatcher(HOUSE);
    matcher.push('ceiling');
    expect(matcher.flush()).toEqual([]);
    expect(matcher.push('fan ')).toEqual([]);
    matcher.push('ti');
    matcher.clear();
    expect(matcher.push('me ')).toEqual([]);
  });

  it('copes with a very long run of letters', () => {
    expect(hear('x'.repeat(100_000), ' house ')).toEqual(['house']);
  });
});

describe('what the words around are about', () => {
  const near = ({ before, after }: Said) => [...before, ...after];
  const shapes = [
    word('battery', ['battery'], { about: (said) => (near(said).includes('doorbell') ? 'doorbell' : null) }),
    word('bolt', ['outage', 'down'], { about: (said) => (said.before.includes('power') ? null : false) }),
  ];

  it('is heard a few words late, and changes a hit already given out', () => {
    const matcher = createMatcher(shapes);
    const [hit] = matcher.push('The battery is ');
    expect(hit).toEqual({ id: 'battery', at: 4, strong: true });
    matcher.push('low on the doorbell ');
    expect(hit!.about).toBe('doorbell');
  });

  it('can say that a word means something else here', () => {
    expect(strengths(shapes, 'the power is down')).toEqual(['bolt strong']);
    expect(strengths(shapes, 'the blinds are down')).toEqual([]);
  });

  it('is given the words of the same sentence only', () => {
    const heard: Said[] = [];
    const matcher = createMatcher([word('a', ['alpha'], { about: (said) => (heard.push({ ...said, after: [...said.after] }), null) })]);
    matcher.push('One. Two alpha three. Four ');
    expect(heard.at(-1)).toMatchObject({ phrase: 'alpha', before: ['two'], after: ['three'], over: true });
  });
});
