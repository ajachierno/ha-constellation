/** What ordinary speech brings up from the real library: the words that are found, and the shapes that then form. */
import { describe, expect, it } from 'vitest';
import { START_RATE } from '../src/cues';
import { createMatcher } from '../src/keywords';
import { createSequence } from '../src/sequence';
import { SHAPES } from '../src/shapes/index';

/** The shapes that a reply calls for, in order, leaving out those that turn out to mean something else. */
function hear(speech: string): string[] {
  const matcher = createMatcher(SHAPES);
  const hits = [...matcher.push(speech), ...matcher.flush()];
  return hits.filter(({ off }) => !off).map(({ id }) => id);
}

/** The shapes that form while this is said, in order. */
function formed(speech: string): string[] {
  const matcher = createMatcher(SHAPES);
  const hits = [...matcher.push(speech), ...matcher.flush()];
  let now = 0;
  const sequence = createSequence(() => now);
  const shown: string[] = [];
  let turn = 0;
  sequence.setSpeaking(true);
  for (; now < speech.length / START_RATE; now += 0.05) {
    while (hits.length && hits[0]!.at / START_RATE <= now) {
      const { id, strong, off } = hits.shift()!;
      if (!off) sequence.cue(id, strong);
    }
    sequence.tick();
    if (sequence.turn !== turn && sequence.shape) shown.push(sequence.shape);
    turn = sequence.turn;
  }
  return shown;
}

describe('the words of the library', () => {
  it('finds every keyword of every shape, whatever the capitals', () => {
    for (const { id, keywords } of SHAPES) {
      for (const word of keywords) {
        // What is down has to be something that can be.
        const said = / down$|crash|offline|unreachable|responding/.test(word) && !/^(server|site|website) /.test(word) ? `the server ${word}` : word;
        const own = said === word ? [id] : ['computer', id];
        expect(hear(`so, ${said}. `), word).toEqual(own);
        expect(hear(said.toUpperCase()), word).toEqual(own);
      }
    }
    // Every word of a thousand shapes, twice, takes a while.
  }, 900_000);

  it('has none that is itself read as a no, but for "not sure", "don’t know" and "not responding"', () => {
    const noes = SHAPES.flatMap(({ id, keywords, weak = [] }) =>
      [...keywords, ...weak].filter((word) => {
        const matcher = createMatcher([{ id: 'a', keywords: ['alpha'] }]);
        return [...matcher.push(`${word} alpha`), ...matcher.flush()].length === 0;
      }).map(() => id),
    );
    expect(noes).toEqual(['question', 'question', 'lightning', 'lightning', 'lightning']);
  });

  it.each([
    ['The hall light switch is off.', 'switch'],
    ['The office switch is now off.', 'switch'],
    ['Both switches are off.', 'switch'],
    ['The dimmer switch is by the stairs.', 'dimmer'],
    ['The patio outlet is on.', 'outlet'],
    ['The smart plug is off now.', 'outlet'],
    ['Both plugs are on.', 'outlet'],
    ['The ceiling fan is on.', 'fan'],
    ['The bedroom fan is on. The porch lantern is off.', 'fan'],
    ['The fan speed is at half.', 'fan'],
    ['The kitchen speaker is a little louder.', 'speaker'],
    ['The robot vacuum is on its way.', 'vacuum'],
    ['The blinds are down.', 'blinds'],
    ['The living room shades are up.', 'blinds'],
    ['The main water valve is closed.', 'valve'],
    ['The garage door is open.', 'garage-door'],
    ['The garage door sensor is fine.', 'garage-door'],
    ['The garage is shut.', 'house'],
    ['The alarm is armed.', 'siren'],
    ['The hall motion sensor is quiet.', 'motion-sensor'],
    ['The back door is open.', 'door-sensor'],
    ['The window sensor is fine.', 'window-sensor'],
    ['The back door is locked.', 'lock'],
    ['The smoke alarms are fine.', 'smoke-detector'],
    ['The humidifier is on.', 'humidifier'],
    ['It is sunny with 60 percent humidity.', 'sun'],
    ['Someone is at the door.', 'doorbell'],
    ['The evening lighting scene is on.', 'scene'],
    ['I fed the fish at noon.', 'fish'],
    ['The bedroom lights are on.', 'bulb'],
    ['The porch light is off.', 'bulb'],
    ['The hall light is now on.', 'bulb'],
    ['The Christmas lights are on.', 'bulb'],
    ['The holiday lights are off.', 'bulb'],
    ['The thermostat is at sixty eight.', 'thermometer'],
    ['There is a leak.', 'drop'],
    ['The driveway camera is on.', 'security-camera'],
    ['It is on the dashboard now.', 'tablet'],
    ['The Zigbee plug is back.', 'zigbee'],
    ['Bluetooth is on.', 'bluetooth'],
    ['It needs a Thread border router.', 'thread'],
    ['It is a 433 MHz plug.', 'rf-433'],
    ['The Wi-Fi is fine.', 'wifi'],
  ])('knows a device by what is said of it: %s -> %s', (speech, id) => {
    expect(new Set(hear(speech))).toEqual(new Set([id]));
  });

  it.each([
    ...['Switch to the other input.', 'I switched it off.', 'I shut off the last of them.', 'It works behind the scenes.'],
    ...['Plug it in and I will find a plug for it.', 'It is a news outlet.', 'I am a big fan of that.', 'The fans are on their feet.'],
    ...['There is a blind spot there.', 'There are two shades of it.', 'The last scene has a second scene in it.'],
    ...['The alarm clock is by the bed.', 'I set an alarm for seven.', 'It was a false alarm.', 'He came armed with questions.'],
    ...['You could fish for it.', 'Turn up the volume.', 'It went up in smoke.', 'There is motion in it.', 'The humidity is at sixty percent.'],
    ...['The room is dimmer now.', 'I lost the thread of it.', 'It cost $433.', 'There were 1,433 of them, 433 of them new.'],
    ...['The price is right.', 'I can print that for you.', 'Remember to call her.', 'As noted, it is fine.', 'Read the fine print.', 'I will post it.'],
    // What is said around a house every day.
    ...['The house is quiet.', 'It is cooler in the house now.', 'It got cold last night.', 'It will be ready late tonight.'],
    ...['The hub sent an alert.', 'It was sent to your phone.', 'I am sending it home.', 'Nobody else is present.', 'Two people are present in the hall.'],
    ...['There is ice cream in the freezer.', 'The ice maker is full.', 'It was a record high.', 'It is a new record high for May.'],
    ...['The sky cleared by noon.', 'The fog has cleared up.', 'It is in holiday mode.'],
  ])('knows that it is no such thing: %s', (speech) => expect(hear(speech)).toEqual([]));

  it.each([
    ['browser', 'tab', 'browser'],
    ['price-tag', 'price', 'discount'],
    ['cart', 'orders', 'cart'],
    ['megaphone', 'announced', 'announcement'],
    ['clapperboard', 'film', 'filming'],
    ['shield', 'protected', 'authenticator'],
    ['printer', 'print', 'printer'],
    ['brain', 'remember', 'noted'],
    ['wrench', 'tools', 'repair'],
    ['house', 'house', 'garage'],
    ['moon', 'tonight', 'bedtime'],
    ['paper-plane', 'sent', 'emailed'],
    ['broom', 'cleared', 'cleaned up'],
  ])('%s: "%s" counts for nothing alone, and only soon after "%s"', (id, weak, strong) => {
    const one = 'so it is ';
    expect(hear(`${one}${weak} again`)).toEqual([]);
    expect(hear(`${one}${strong} and then ${weak} again`)).toEqual([id, id]);
    expect(hear(`${one}${strong} ${one.repeat(5)}${weak} again`)).toEqual([id]);
  });
});

/** Something is out of service, which is not the same as less of something. */
const OUTAGE: [string, boolean][] = [
  ['The server is down.', true],
  ['The site went down at noon.', true],
  ['Both sites are down.', true],
  ['The media server went down 12 minutes ago.', true],
  ['The website has been down since noon.', true],
  ['Traffic was fine until the server went down.', true],
  ['The internet went down again.', true],
  ['The power is down.', true],
  ['There was a power cut.', true],
  ['The app crashed.', true],
  ['The server had a crash.', true],
  ['The site is down for the week.', true],
  ['The garage door sensor is down.', true],
  ['The server in the garage is down.', true],
  ['The camera at the front door went down.', true],
  ['One of the servers is down.', true],
  ['On Tuesday the site went down.', true],
  ['The site went down at one point.', true],
  ['Traffic is up and the server is down.', true],
  ['The porch light is offline.', true],
  ['The doorbell is offline.', true],
  ['Two cameras went offline.', true],
  ['Three devices are offline.', true],
  ['The API is unreachable.', true],
  ['The printer is not responding.', true],
  ["The router isn't responding.", true],
  ['There was an outage.', true],
  ['It crashed at noon.', false],
  ['The car crash was on the news.', false],
  ['The market crashed.', false],
  ['It was a crash course.', false],
  ['I can work offline.', false],
  ['She is unreachable.', false],
  ['The site is not offline.', false],
  ['The server is not down.', false],
  ['The phone battery is going down.', false],
  ['The CPU on the server is down.', false],
  ['Sales are down but the server is up.', false],
  ['The server is up but sales are down.', false],
  ['The price of the server went down.', false],
  ['The mood on the site is down.', false],
  ['Orders from the site and the server went down.', false],
  ['The price we paid last week for the new server in the garage went down.', false],
  ['The site is down a few places.', false],
  ['The site is down 12 percent.', false],
  ['The site is down 12%.', false],
  ['The site went down 12%', false],
  ['The site is down about 12% this week.', false],
  ['The site is down in sales.', false],
  ['The site is down to three errors.', false],
  ['The temperature went down.', false],
  ['The blinds went down.', false],
  ['The sun went down.', false],
  ['The kids are down for a nap.', false],
];

/** Words that could mean a shape and here do not, or that a no takes back. */
const NOTHING = [
  'There were no errors last night.',
  'The check ended with 0 failed and nothing skipped.',
  'No problem, I can do that.',
  "It isn't finished yet.",
  "It didn't complete, but it wasn't a failure.",
  'Every time I look, it takes some time.',
  'You are done for the day.',
  'Is there a problem?',
  'I have the tools I need.',
  'Make yourself at home.',
  'I left you a message.',
  'I can open that door for you.',
  'I did that in order to save a step.',
  'The key thing is to go slowly.',
  'In the event that it stops, tell me.',
  'The C drive has room.',
  'There is nothing to report.',
  'That is a good question.',
  'It is clear to me now.',
  'No rain today.',
  // Lists, whose no covers the whole of them.
  'No errors, warnings, or failed checks.',
  'There is no leak, water damage or smoke.',
  'Neither the backup nor the server failed.',
  '0 errors, 0 warnings, 0 failures.',
  'You have no meetings, appointments or deliveries.',
  'I saw no rain, snow or storms in the forecast.',
  'It never lost the network, the internet or the router.',
  // Other ways to say no.
  'There are no errors on 192.0.2.5 or failures.',
  'I couldn’t find a single warning.',
  'I cant see any errors, warnings or failures.',
  'I was unable to find any errors.',
  'The log is free of errors and warnings.',
  'There is hardly any rain.',
  // What an assistant says in passing.
  'Hello, how can I help?',
  'Let me review that and get back to you.',
  "I'll show you what I mean.",
  'Good call, I will do it that way.',
  'For the record, I agree with you.',
  'The first place to look is where we left it.',
  'Let me find that for you.',
  'We are up to date this week.',
  'Hold on, let me look.',
  'You have learned it by heart.',
  'We can win this one.',
  'Let us lock that in.',
  'We can map it out together.',
  'There is no charge for that.',
  'We are in sync now.',
  'Once you have finished, tell me.',
  'Sorry to keep you waiting.',
  'Sorry, that is an error on my part.',
  'Water under the bridge.',
  'I will keep you posted.',
  'I can deal with that.',
  'You are signed in.',
];

const MEANT: [string, string][] = [
  ['The CPU usage is high.', 'computer'],
  ['That machine is low on memory.', 'computer'],
  ['The battery usage is normal.', 'battery'],
  ['The battery is at forty percent.', 'battery'],
  ['Your water usage is high.', 'water-meter'],
  ['The usage is about normal.', 'gauge'],
  ['The front door of your home is shut.', 'house'],
  ['The repair is booked.', 'wrench'],
  ['You have three new emails.', 'envelope'],
  ['There is a message in your inbox.', 'inbox'],
  ['The new video is up.', 'play'],
  ['The graph is on the wall.', 'chart'],
  ['The wash completed.', 'check'],
  ['One of them failed.', 'warning'],
  ['0 errors, one warning.', 'warning'],
  ['The one at 192.0.2.5 failed.', 'warning'],
  ['Version 2.0 failed.', 'warning'],
  ['No errors, but the backup failed.', 'cloud'],
  ['There were no errors in 2026. The backup finished.', 'cloud'],
  ['Nothing failed; the garage is open.', 'house'],
  ['No problem, the garage is shut.', 'house'],
  ['No. Your email is here.', 'envelope'],
  ['It did not finish because the server stopped.', 'computer'],
  ['You missed a call.', 'phone'],
  ['The weather forecast is good.', 'sun'],
  ['There is a storm on the way.', 'raincloud'],
  ['It is icy out there.', 'snowflake'],
  ['It is 71 degrees upstairs.', 'thermometer'],
  ['There is a traffic jam on the way.', 'car'],
  ['The drive is an hour by that road.', 'car'],
  ['You have a meeting at ten.', 'calendar'],
  ['Your order has shipped.', 'package'],
  ['The drone is on its way.', 'drone'],
  ['The router is fine.', 'wifi'],
  ['The spare key is under the mat.', 'key'],
  ['You won by three.', 'trophy'],
  ["I'm not sure about that.", 'question'],
  ["I don't know yet.", 'question'],
  ['It is still pending.', 'hourglass'],
  ['The PDF is on your desk.', 'document'],
  ['It has a rating of five.', 'star'],
  ['It is up from nine.', 'arrow-up'],
  ['It dropped by a third.', 'arrow-down'],
  ['It is past your bedtime.', 'moon'],
  ['Good night, sleep well.', 'moon'],
  ['Good morning.', 'coffee'],
  ['It is early in the morning there.', 'sunrise'],
  ['Here is the address.', 'pin'],
  ['The movie starts at eight.', 'tv'],
  ['I put on a playlist.', 'note'],
  ['The automation is on.', 'gear'],
  ['The rocket went up at noon.', 'rocket'],
  ['The form is submitted.', 'paper-plane'],
  ['Your message was sent.', 'paper-plane'],
  ['Congratulations on that.', 'fireworks'],
  ['It is her birthday next week.', 'gift'],
  ['There is a present under the tree.', 'gift'],
  ['I will remember that.', 'brain'],
  ["Noted, I'll remember that.", 'brain'],
  ['They are filming in the garden.', 'clapperboard'],
  ['I have an announcement for everyone.', 'megaphone'],
  ['I cleaned up the list.', 'broom'],
  ['She signed the form.', 'handshake'],
  ['Your heart rate is fine.', 'heart'],
  ['I will search for it.', 'magnifier'],
];

const ORDINARY = `Good to hear from you. I had a look at everything this time, and it is mostly fine.
Two things are worth knowing. The first is that the work took a little longer than it did last week,
which is not a problem, but it is something to keep an eye on. The second is that one timer still has an old
time on it, so I would like to go over it again when you have a moment. In short, there is nothing you have to
do right now. If you want, I can go through the list and tell you what I would change, one thing at a time, and
you can say yes or no to each. Some of them are small. A few would take me most of an hour, so it is best to pick
the ones that matter to you. I have all the tools I need for that. When it is done I will let you know, and if
something does not look right to you, say so and I will put it back the way it was before.`;

/** A round-up of a house, which is full of words that have a shape. */
const ROUND_UP = `Good morning. The robot vacuum finished downstairs, and all of the lights are off except for one.
The backup failed, because the server wanted a new password, so you will have to sign in yourself. The garage is
shut, the back door is locked and the thermostat is at sixty eight degrees. The washing machine is waiting for you,
and the battery in the hall motion sensor is low. You have one meeting on the calendar today, at two. I can show you
the list if you want it. There is a package on the way, and rain is due by noon, so the blinds can stay where they are.`;

describe('what speech brings up', () => {
  it.each(NOTHING)('nothing for: %s', (speech) => expect(formed(speech)).toEqual([]));
  it.each(MEANT)('%s -> %s', (speech, id) => expect(formed(speech)).toEqual([id]));
  it.each(OUTAGE)('lightning for an outage only: %s %s', (speech, yes) => expect(hear(speech).includes('lightning')).toBe(yes));

  it('breaks from one thing to the outage it has, once that has been seen', () => {
    expect(formed('The garage door sensor is down, so I will have a look at it in a little while.')).toEqual(['garage-door', 'lightning']);
  });

  it('raises the check mark and no warning when a job ends without a list of troubles', () => {
    expect(formed('It finished without errors, warnings or problems.')).toEqual(['check']);
    expect(formed('The backup has finished, and there is nothing more to tell you about it.')).toEqual(['cloud', 'check']);
  });

  it('is hardly anything over a minute of ordinary talk', () => {
    expect(ORDINARY.length / START_RATE).toBeGreaterThan(55);
    expect(formed(ORDINARY).length).toBeLessThanOrEqual(2);
  });

  it('is a calm run of shapes over a round-up, each held long enough to see', () => {
    const shown = formed(ROUND_UP);
    expect(shown.length).toBeGreaterThanOrEqual(6);
    expect(shown.length).toBeLessThanOrEqual(ROUND_UP.length / START_RATE / 2.4);
    // One comes back at most, and no sooner than its 20 seconds.
    expect(new Set(shown).size).toBeGreaterThanOrEqual(shown.length - 1);
  });
});
