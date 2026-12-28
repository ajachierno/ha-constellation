/** Finds the words that call up a shape in what the voice says, as it arrives. */

/** Longer than any word looked for. The rest of a longer one is not kept. */
const LONGEST = 40;
const LETTER = /[\p{L}\p{N}'’‘ʼ`]/u;
/** What ends the reach of a no. A comma does not: "No errors, warnings or failures." */
const STOP = /[.;:!?—–\n]/;
/** How many words before a weak one another of its shape's may be. */
export const NEAR_WORDS = 12;
/** How many words of the same sentence, before a shape's word and after it, say what it is about. */
export const WORDS_BEFORE = 8;
export const WORDS_AFTER = 8;
/** A word is ignored when one of these is before it in the same clause: "no errors", "0 failed". */
const NO = new Set([
  ...['no', 'not', 'never', 'without', 'zero', '0', 'nothing', 'none', 'neither', 'nor', 'nobody', 'cannot'],
  ...['hardly', 'barely', 'scarcely', 'rarely', 'seldom'],
  // Every "n't" there is, as `plain` leaves it, so one written without its apostrophe is the same.
  ...['is', 'are', 'was', 'were', 'ai', 'do', 'does', 'did', 'has', 'have', 'had', 'ca', 'could', 'wo', 'would'].map(nt),
  ...['sha', 'should', 'must', 'might', 'may', 'need', 'ought', 'dare'].map(nt),
]);
/** The same in more than one word, up to three. */
const NO_PHRASES = ['unable to', 'failed to find', 'free of', 'clear of'];
/** These begin a clause that a no before them does not cover: "No errors, but the alarm is on." */
const TURNS = new Set(['but', 'however', 'although', 'though', 'except', 'because', 'just', 'only']);
/** After a no and before a comma, these make a remark of their own: "No problem, the lights are off." */
const REMARKS = new Set(['problem', 'worries', 'bad', 'doubt', 'rush', 'yet', 'really', 'quite', 'exactly']);
/** A count after a comma is news of its own: "0 open, 3 closed". So is "so": "I couldn't reach it, so the lamp is still on." */
const COUNT = /^([1-9]\d*|one|two|three|four|five|six|seven|eight|nine|ten)$/;

/** After a figure, one of these may be inside a longer number: 192.0.2.5, 0.5, 1,200, 10:30. */
const JOINT = /[.,:/-]/;
/** After a 0, these show that it counts nothing: "It fell to 0 and the heating came on." */
const NOT_COUNTED = new Set([
  ...['and', 'or', 'so', 'then', 'when', 'to', 'at', 'in', 'on', 'by', 'for', 'from', 'after', 'before', 'until', 'is', 'was'],
]);

function nt(verb: string): string {
  return `${verb}nt`;
}

function plain(word: string): string {
  return (
    word
      .toLowerCase()
      .replace(/[’‘ʼ`]/g, "'")
      // "The house's door" is about a house.
      .replace(/'s$/, '')
      .replaceAll("'", '')
  );
}

const wordsOf = (text: string) =>
  text
    .split(/[^\p{L}\p{N}'’‘ʼ`]+/u)
    .map(plain)
    .filter(Boolean);

/**
 * A shape's word or phrase, and the words of the same sentence before and after it, all as `plain` leaves them.
 * Those after it come in one at a time, until the sentence is `over`.
 */
export type Said = { phrase: string; before: readonly string[]; after: readonly string[]; over: boolean };

/** What the matcher needs to know about a shape. */
export type Word = {
  id: string;
  /** Whole words or phrases that always call for it. Capitals and apostrophes make no difference. */
  keywords: readonly string[];
  /** Words that call for it only soon after another of its words. */
  weak?: readonly string[];
  /** Phrases that hold a keyword and mean something else. They call for nothing. */
  except?: readonly string[];
  /** Its words count even after a no, as in "I'm not sure". */
  evenAfterNo?: boolean;
  /**
   * What the words around one of its own are about, or null if that cannot be told.
   * With `false` the word means something else here and does not call for the shape after all.
   */
  about?: (said: Said) => string | null | false;
};

/**
 * A shape called for, how many characters into the reply the word for it starts, and how sure a sign that is.
 * `about` is what the shape makes of the words around it, and `off` is set if those say that it means something else.
 * Both can change after the hit is given out, as the next few words come in.
 */
export type Hit = { id: string; at: number; strong: boolean; about?: string; off?: true };

/** What a phrase means: a shape, or nothing. */
type Meaning = { id: string; strong: boolean; evenAfterNo: boolean; about?: Word['about'] } | null;
/** A phrase that was said. `from` and `to` count words since the reply began. */
type Match = { phrase: string; meaning: Meaning; from: number; to: number; at: number; around: Around };
/** The words around a phrase, those after it still coming in, and the hit it became. */
type Around = Said & { after: string[]; over: boolean; hit?: Hit; about?: Word['about'] };

/**
 * Matches whole words and phrases. A word counts once the character after it is
 * known, or at `flush`, so one split between two pieces of text is read as one.
 * The longest phrase wins, so a word that may begin one waits for the next word.
 */
export function createMatcher(shapes: readonly Word[]) {
  const phrases = new Map<string, Meaning>();
  for (const { id, keywords, weak = [], except = [], evenAfterNo = false, about } of shapes) {
    for (const k of keywords) phrases.set(wordsOf(k).join(' '), { id, strong: true, evenAfterNo, about });
    for (const k of weak) phrases.set(wordsOf(k).join(' '), { id, strong: false, evenAfterNo, about });
    for (const k of except) phrases.set(wordsOf(k).join(' '), null);
  }
  /** What a phrase may start with, short of the whole of it. */
  const beginnings = new Set<string>();
  let longest = 1;
  for (const phrase of phrases.keys()) {
    const words = phrase.split(' ');
    longest = Math.max(longest, words.length);
    for (let n = 1; n < words.length; n++) beginnings.add(words.slice(0, n).join(' '));
  }

  let word = '';
  /** `denied` is whether a no before the word covers it. */
  let recent: { text: string; at: number; denied: boolean }[] = [];
  /** A no is in force for the words that follow. */
  let no = false;
  /** The words since the last comma or stop. */
  let clause: string[] = [];
  /** The character before, and whether the word being read is the first after a comma. */
  let before = ' ';
  let listed = false;
  /** A mark straight after a figure, until the next character says whether it is inside a number. */
  let joint = '';
  /** The word being read, or about to be, is the rest of a number. */
  let joined = false;
  /** The word before is a 0 standing alone, which is what the no in force comes from. */
  let zero = false;
  /** Words, and characters, read so far. */
  let count = 0;
  let read = 0;
  /** Where the word being read starts. */
  let started = 0;
  /** Matches that a longer phrase could still take over. */
  let held: Match[] = [];
  /** For each shape, its words that have been said and when each last was. */
  const said = new Map<string, Map<string, number>>();

  /** The latest words of this sentence, and the phrases in it that still want to hear what comes after them. */
  let line: string[] = [];
  let listening: Around[] = [];

  /** The words from number `from` to the latest. */
  const since = (from: number) => recent.slice(recent.length - (count - from)).map(({ text }) => text);

  function latest(): Match | null {
    for (let n = Math.min(longest, recent.length); n > 0; n--) {
      const phrase = since(count - n).join(' ');
      const meaning = phrases.get(phrase);
      if (meaning === undefined) continue;
      const around: Around = { phrase, before: line.slice(0, -n).slice(-WORDS_BEFORE), after: [], over: false, about: meaning?.about };
      return { phrase, meaning, from: count - n, to: count, at: recent.at(-n)!.at, around };
    }
    return null;
  }

  /** Has a hit say what the words around it so far make of it. */
  function judge(hit: Hit, around: Around): void {
    const about = around.about!(around);
    delete hit.about;
    delete hit.off;
    if (about === false) hit.off = true;
    else if (about) hit.about = about;
  }

  /** Takes in a word, and says whether a no covers it. */
  function covered(text: string): boolean {
    if (zero && NOT_COUNTED.has(text)) no = false;
    zero = false;
    if (TURNS.has(text) || (listed && (text === 'so' || COUNT.test(text)))) no = false;
    const was = no;
    clause.push(text);
    const said = ` ${clause.slice(-3).join(' ')}`;
    if (text === '0') {
      zero = !joined && !no;
      if (!joined) no = true;
    } else if (NO.has(text) || NO_PHRASES.some((phrase) => said.endsWith(` ${phrase}`))) no = true;
    listed = joined = false;
    return was;
  }

  /** The clause is over. */
  function stop(): void {
    no = zero = false;
    clause = [];
    for (const around of listening) {
      around.over = true;
      if (around.hit) judge(around.hit, around);
    }
    line = [];
    listening = [];
  }

  /** A mark that is not part of a word has been read. */
  function mark(c: string): void {
    if (STOP.test(c) || (c === '-' && before === ' ')) stop();
    else if (c === ',') {
      // "No, the lamp is on." The no stands alone, so it is about what came before.
      if (NO.has(clause[0] ?? '') && (clause.length === 1 || (clause.length === 2 && REMARKS.has(clause[1]!)))) no = false;
      clause = [];
    } else if (before === ',') listed = true;
  }

  /** Whether a match counts, and for how much. */
  function weigh({ phrase, meaning, from, to, at, around }: Match): Hit[] {
    if (!meaning) return [];
    const { id, strong, evenAfterNo } = meaning;
    if (!evenAfterNo && recent[from - (count - recent.length)]!.denied) return [];
    const hit: Hit = { id, at, strong };
    if (around.about) judge(hit, around);
    if (hit.off) return [];
    let mine = said.get(id);
    if (!mine) said.set(id, (mine = new Map()));
    // Another word for the same shape. One word said twice is no better than once.
    const backed = [...mine].some(([other, when]) => other !== phrase && to - when <= NEAR_WORDS);
    mine.set(phrase, to);
    if (!strong && !backed) return [];
    around.hit = hit;
    return [hit];
  }

  /** The word so far is complete. The shapes it settles, if any. */
  function finish(): Hit[] {
    const done = plain(word);
    word = '';
    if (!done) return [];
    count += 1;
    recent = [...recent, { text: done, at: started, denied: covered(done) }].slice(-(3 * longest));
    line = [...line, done].slice(-(WORDS_BEFORE + longest));
    for (const around of listening) {
      around.after.push(done);
      if (around.hit) judge(around.hit, around);
    }
    listening = listening.filter(({ after }) => after.length < WORDS_AFTER);
    const match = latest();
    if (match) held = [...held.filter(({ from }) => from < match.from), match];
    if (match?.meaning?.about) listening.push(match.around);
    /** A phrase that is still being said takes in this match. */
    const waits = (m: Match) => {
      for (let from = Math.max(0, count - longest); from <= m.from; from++) {
        if (beginnings.has(since(from).join(' '))) return true;
      }
      return false;
    };
    const ready = held.filter((m) => !waits(m));
    held = held.filter(waits);
    return ready.flatMap(weigh);
  }
  function clear(): void {
    word = '';
    listed = joined = false;
    joint = '';
    stop();
    before = ' ';
    recent = [];
    held = [];
    said.clear();
    count = read = 0;
  }

  return {
    /** The shapes called for in this text, in order. */
    push(text: string): Hit[] {
      const found: Hit[] = [];
      for (const c of text) {
        if (joint) {
          if (/\d/.test(c)) {
            joined = true;
            // The 0 before it was only the start of a number.
            if (zero) no = zero = false;
          } else {
            mark(joint);
            before = joint;
          }
          joint = '';
        }
        if (!LETTER.test(c)) {
          found.push(...finish());
          if (JOINT.test(c) && /\d/.test(before)) joint = c;
          else mark(c);
        } else if (word.length <= LONGEST) {
          if (!word) started = read;
          word += c;
        }
        before = c;
        read += c.length;
      }
      return found;
    },
    /** The voice has finished a reply, so its last word is complete. */
    flush(): Hit[] {
      const found = [...finish(), ...held.flatMap(weigh)];
      clear();
      return found;
    },
    /** Forgets everything, such as when the voice is cut off. */
    clear,
  };
}
