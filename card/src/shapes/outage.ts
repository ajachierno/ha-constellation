/**
 * Whether words such as "down" and "offline" tell of an outage. They do only when
 * their subject is something that can be out of service: "the server is down", and
 * not "the price is down". It would sooner find nothing than guess.
 */
import { WORDS_BEFORE, type Said } from '../keywords';

const words = (text: string) => new Set(text.split(' '));
const any = (list: readonly string[], of: ReadonlySet<string>) => list.some((word) => of.has(word));

const NUMBERS = words(
  'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen ' +
    'twenty thirty forty fifty sixty seventy eighty ninety hundred',
);
const isNumber = (word: string) => /^\d/.test(word) || NUMBERS.has(word);

/** What can be offline: devices, services and sites, by what they are. */
const CAN_BE_OFFLINE = words(
  'phone phones pc computer computers laptop laptops machine machines server servers router routers gateway gateways bridge hub hubs ' +
    'switch switches printer printers sensor sensors doorbell camera cameras thermostat thermostats speaker speakers tablet tablets ' +
    'plug plugs light lights lock locks tv device devices site sites website websites page pages vpn api app apps service services ' +
    'integration integrations internet wifi fi network connection link power electricity grid dashboard system systems database',
);
/** What is counted or measured, for "down in sales". It is not a list of all that can fall: only what can be offline is ever out. */
const MEASURES = words(
  'battery cpu memory disk temperature humidity traffic sales orders views visits visitors ratings rating rank rankings reviews ' +
    'bill bills price prices cost costs usage rate rates count score scores level levels load speed numbers errors',
);
const UNITS = words('percent percentage degrees dollars cents');
const TIMES = words('time times second seconds minute minutes hour hours day days week weeks month months');
const ROUGHLY = words('about around nearly almost roughly over another some');
/** What joins two clauses, the second with a subject of its own. */
const JOINS = words('until when because after while since but as so then before if');
/** What may stand between a subject and "down" or "offline". */
const VERBS = words(
  'is are was were be been being has have had went gone going goes keeps kept started will would may might could now just still also again ' +
    'currently suddenly briefly completely totally apparently all both which that',
);
const DETERMINERS = words('the a an your my our his her its their this that these those both all another every each no');
const PREPOSITIONS = words('of on in at from for to with by about between across under over near behind inside outside via');
/** "One of the servers" is about servers. */
const PARTS = words('one two three four five some all both part parts most many several few each any half');

/**
 * The main word of the thing that did something, from the words before the verb: "server" of "the server in the
 * garage", "price" of "the price of the server", "battery" of "the phone battery". Null if it cannot be told.
 */
function subjectOf(before: readonly string[], cut: boolean): string | null {
  let end = before.length;
  while (end > 0 && (VERBS.has(before[end - 1]!) || (end > 1 && isNumber(before[end - 1]!)))) end--;
  if (end === 0) return null;
  const last = before[end - 1]!;
  let i = end - 1;
  while (i >= 0 && !DETERMINERS.has(before[i]!) && !PREPOSITIONS.has(before[i]!)) i--;
  while (i >= 0 && DETERMINERS.has(before[i]!)) i--;
  // It began with "the", or with the sentence, and did not belong to something before it.
  if (i < 0 || !PREPOSITIONS.has(before[i]!)) return last;
  const owner = before.slice(0, i);
  // "On Tuesday the site": nothing is there for it to belong to, unless that was too far back to be kept.
  if (!owner.length) return cut ? null : last;
  if (before[i] === 'of' && PARTS.has(owner.at(-1)!)) return last;
  return subjectOf(owner, cut);
}

/** Whether what follows "down" is how far: "12 percent", "to three", "in sales". How long is not: "for the week". */
function isAmount(after: readonly string[], over: boolean): boolean {
  const [first, second] = after;
  if (first === 'to' || first === 'from') return true;
  if ((first === 'in' || first === 'on') && MEASURES.has(second ?? '')) return true;
  if (/^(a few|a couple of|a couple|several|some) (points|places|spots|positions)\b/.test(after.join(' '))) return true;
  if (any(after.slice(0, 4), UNITS)) return true;
  const at = after.findIndex((word) => !ROUGHLY.has(word));
  if (at < 0 || !isNumber(after[at]!)) return false;
  // A percent sign is not a word. "Down 12" may still become "down 12 minutes ago".
  const unit = after[at + 1];
  return unit === undefined ? over : !TIMES.has(unit);
}

/**
 * Whether something is out of service. An outage or a power cut says so by itself. Anything else counts only if
 * what is down, or offline, is a thing that can be: the rest has only fallen, or means something else.
 */
export function isOutage({ phrase, before, after, over }: Said): boolean {
  if (/^(outages?|power cuts?)$/.test(phrase)) return true;
  const from = before.reduce((start, word, i) => (JOINS.has(word) ? i + 1 : start), 0);
  // "Server down" is one phrase here, with its subject in it.
  const inside = / down$/.test(phrase) && CAN_BE_OFFLINE.has(phrase.split(' ')[0]!) ? [phrase.split(' ')[0]!] : [];
  // "The server had a crash."
  const mine = [...before.slice(from), ...inside];
  while (/^crash/.test(phrase) && DETERMINERS.has(mine.at(-1) ?? '')) mine.pop();
  // "Orders from the site and the server": all of it is one subject.
  const and = mine.lastIndexOf('and');
  if (and > 0 && any(mine.slice(0, and), MEASURES) && !any(mine.slice(0, and), VERBS)) return false;
  const subject = subjectOf(mine, from === 0 && before.length >= WORDS_BEFORE);
  return subject !== null && CAN_BE_OFFLINE.has(subject) && !isAmount(after, over);
}
