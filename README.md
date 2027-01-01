# Constellation

Constellation is a Home Assistant integration with its own dashboard card. You tap the card and talk to your home in a live voice call. Calls go through [OpenRouter](https://openrouter.ai) with your own API key, and the voice can control the devices you have made available to Assist, Home Assistant's built-in voice assistant. Calls cost money, paid from your OpenRouter credit. See [Cost and limits](#cost-and-limits).

![The card during a call, with its points forming a light bulb](docs/card.png)

During a call, a line under the sphere says what the voice is doing. When a reply mentions something, such as the kitchen light, the points can form a shape for it.

This project is not made or endorsed by Home Assistant or OpenRouter.

## Screenshots

![The card during a call: its points form a sun, a dishwasher, a dog, a slice of pizza and a padlock as the voice speaks of each](docs/demo.gif)

The clip has no sound. It is the card itself, playing a reply written for the recording, so that it shows a few of the 1,026 shapes one after another. No call was made for it.

These pictures were taken during real calls on a real Home Assistant, in Edge on a desktop computer. The question was a recording played as the microphone.

| | |
| --- | --- |
| ![The card before a call, with the words "Tap to talk"](docs/idle.png) | ![The card while it listens to a question](docs/listening.png) |
| Waiting for a tap | Listening to "turn on the living room overhead lights" |
| ![The card while the voice answers](docs/speaking.png) | ![The card in a light theme, with its points forming a light bulb](docs/light-theme.png) |
| Answering | A light theme, while the voice explains why a light came on |

## Requirements

- Home Assistant 2026.10 or newer.
- An OpenRouter account with credit, and an API key with realtime access. At the time of writing, OpenRouter's [realtime documentation](https://openrouter.ai/docs/guides/overview/multimodal/realtime) asks for a key in its Global data region.
- A browser that reaches Home Assistant over https. See [Microphone](#microphone).

## Install

You need HACS, the community store for Home Assistant. From Home Assistant 2026.11 it is built in and called Marketplace. On 2026.10 it is not built in, so [install HACS](https://www.hacs.xyz/docs/use/download/download/) first.

[![Open this repository in your Home Assistant.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=ajachierno&repository=ha-constellation&category=integration)

1. Open HACS.
2. Open the three-dot menu and choose "Custom repositories".
3. Add `https://github.com/ajachierno/ha-constellation` with the type "Integration".
4. Open Constellation in the list and download it.
5. Restart Home Assistant.

Once Constellation is accepted into the default catalog, you can skip steps 2 and 3.

## Set up

[![Add the Constellation integration to your Home Assistant.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=constellation)

1. Create an API key in your OpenRouter account.
2. In Home Assistant, go to Settings, then Devices & services, and add the integration "Constellation".
3. Paste the key.

The setup screen lists everything that leaves your network, and you have to tick "I understand what is sent outside my network" before it goes on. The key is stored in Home Assistant and is not sent to the dashboard. Setup checks that OpenRouter accepts the key. It does not check for credit or realtime access, so a problem with those shows up on the first call.

To replace the key, open the integration under Settings, then Devices & services, and choose "Reconfigure" from its three-dot menu. Your other settings stay as they are.

To change how calls behave, open the integration's settings. Changes apply from the next call. Turning off "House control", history, web search or "Allow locks, alarms and garage doors", or turning on "Administrators only", takes effect at once, also for what the voice may do in calls that are running.

| Setting | What it does | Default |
| --- | --- | --- |
| Model | `openai/gpt-realtime-2.1` or `openai/gpt-realtime-2.1-mini`, the smaller variant | `openai/gpt-realtime-2.1` |
| Voice | One of ten voices | `marin` |
| Personality | Instructions for how the assistant talks and behaves | A short friendly prompt |
| House control | Lets the voice read and control exposed devices. When off, it only talks | On |
| Allow locks, alarms and garage doors | See [What the voice can control](#what-the-voice-can-control) | Off |
| Let the voice read the history of your home | See [History](#history) | Off |
| Let the voice search the web | See [Web search](#web-search) | Off |
| Sphere | What the points of the sphere stand for, see [The sphere](#the-sphere) | Points of its own |
| Longest call | A call ends at this length, 1 to 30 minutes | 10 minutes |
| Hang up on silence | A call ends after this long with nobody speaking, 30 to 600 seconds | 120 seconds |
| Daily limit | Total call minutes per day for the whole house. 0 means no limit | 60 minutes |
| Administrators only | Only administrators can start a call | Off |

## Add the card

Before your first call, read the [warning about door relays](#locks-alarms-and-garage-doors).

Edit a dashboard, choose "Add card" and pick Constellation. If it is not in the list, reload the browser page. Tap the card to start a call, and tap it again to hang up. Leaving the dashboard also hangs up.

The visual editor covers every option. In YAML, the text form of a dashboard's settings, it looks like this:

```yaml
type: custom:constellation-card
title: Kitchen
size: large
```

| Option | Values | Default |
| --- | --- | --- |
| `title` | Any text | No title |
| `accent` | Colour of the sphere: `[255, 152, 0]`, or any CSS colour | Your theme's primary colour |
| `size` | `small`, `medium`, `large`, `xlarge` | `medium` |
| `shapes` | `true`, `false`. There are 1,026 shapes | `true` |
| `sounds` | `off`, `low`, `medium`, `high` | `low` |
| `background` | `black`, or `theme` for the colour your theme gives a card | `black` |
| `explore` | `true` to zoom in on the sphere and turn it, with the names of your devices beside the points | `false` |
| `sphere` | `integration`, `room`, `network` or `paths`, to draw this card's sphere from something other than the integration's "Sphere" option | The integration's option |

The visual editor only takes `accent` as red, green and blue. If your device asks for reduced motion, the sphere does not animate and shapes make no sound.

## What the voice can control

The voice uses Assist, Home Assistant's built-in voice assistant. It only sees the entities (the individual lights, switches, sensors and so on) that you have exposed to Assist, under Settings, then Voice assistants, then Expose. Home Assistant may expose new entities there automatically, so check the list.

Anyone who can start a call can use everything exposed to Assist, whatever their own permissions, apart from what the rule below refuses. There are no per-user device permissions. By default every signed-in user can start a call. Turn on "Administrators only" to limit that. The voice can also mishear you.

### Locks, alarms and garage doors

While "Allow locks, alarms and garage doors" is off, which is the default, the voice cannot operate:

- Locks and alarm panels.
- Garage, gate and door covers.
- Anything else on the same device as one of those. This includes the light on a garage door opener, a lock's settings and restart button, a doorbell's light if the doorbell has a door relay, and switches an alarm hub puts on the same device as its panel.
- Some buttons, switches and selects that certain integrations use to open a door or change an alarm.
- Scripts, scenes and automations that reach any of the above, or whose targets cannot be worked out.

The voice can still tell you the state of anything you have exposed, including whether a door is locked.

With the option on or off, the voice can cancel timers that were set by voice, but not start, change or read them.

> Warning: some integrations expose a door release as an ordinary switch or button. Constellation knows a number of these, but that list cannot be complete. The same goes for anything you have wired to a door yourself: a relay, smart plug or button pusher, a template entity (one you define with a formula), or an entity from MQTT or ESPHome, two common ways to connect home-built devices. If one of these is exposed to Assist, anyone who can start a call can operate it, even with the option off.
>
> Home Assistant exposes switches and covers to Assist by default, so a door relay may already be on the list. Before your first call, go to Settings, then Voice assistants, then Expose, and take off anything that opens a door through a generic relay.

The rule also does not catch these:

- A garage door cover that has no device class, the label that says what kind of thing it is. It counts as an ordinary cover. To fix this, open the entity's settings in Home Assistant and set "Show as" to Garage door, Gate or Door.
- Automations that react to what the voice changes. If turning on a light starts an automation that unlocks a door, the door unlocks.
- Helper switches, buttons, template entities and remote activities that operate a door but are not on the same device as it.
- Tools from other integrations that wrongly say they only read.
- Messages and media. A media player told to play an address can call a web hook, an address that triggers something when visited, on your network. A notification or announcement can be acted on by whatever receives it, such as a bot, a phone automation or a smart speaker.

### Refused while the option is off, even when harmless

The check refuses what it cannot follow. You may see this with:

- Scripts and automations that use an action belonging to one brand or integration. Examples are Sonos snapshots, `hue.activate_scene`, Music Assistant's play action, MQTT messages, ESPHome actions, web requests and shell commands.
- Scripts that send remote control codes, or start a conversation on a voice satellite.
- Scripts that choose what to play when they run, or take a target or an action from a template. Templates in fields such as brightness or a message are fine.
- Scripts that refer to a script, scene, cover or group, area, floor, device or label that is missing or unavailable, and scenes that do not list their entities.
- Scripts and automations that only read a lock, alarm or garage door in a condition or trigger.
- Room requests with no device type, such as "turn on the hallway", if the room has an exposed lock, alarm or garage door.
- Cancelling the timers of an area that has an exposed lock, alarm or garage door.
- Relay outputs of some alarm panels, Axis devices and UniFi Protect, even if one only switches a light.
- Intent scripts, which are voice commands you write in `configuration.yaml`, and tools from other integrations that are not marked as read-only.

Scripts built from the ordinary actions for lights, switches, covers, climate, media players, vacuums, helpers and notifications work. The exception is a notifier that runs a command, sends a web request or passes the message to another system, such as the command line, REST, AWS, MQTT or KNX ones. A notify group that includes one is refused too.

## Cost and limits

Calls cost money. They are paid from your OpenRouter credit, at the rates on the model's OpenRouter page. Depending on the model, OpenRouter counts minutes, tokens or other units. Constellation assumes that a call costs money for as long as it is connected, and the card keeps sending audio for the whole call, also while nobody speaks. Anyone allowed to start a call spends your credit.

At the time of writing, OpenRouter's [realtime documentation](https://openrouter.ai/docs/guides/overview/multimodal/realtime) says:

- It holds $0.50 of your balance for each open session. The hold is not a charge, and is released when the session closes.
- All holds together, plus recent spending that has not been settled yet, must fit within half your balance. That comes to about $1 of balance for each call running at the same time.
- A session lasts at most 30 minutes, and ends after 5 minutes with no traffic.

Three settings limit what calls can cost:

- Longest call: 10 minutes by default.
- Hang up on silence: 120 seconds by default. The time does not run while you or the voice are speaking, or while the voice is carrying out a request.
- Daily limit: 60 minutes by default, shared by everyone. It resets at midnight in Home Assistant's time zone.

A call also ends after 10 seconds without any audio from the microphone. One screen holds one call at a time. Up to three calls can run at once in the whole house, and all of them count towards the daily limit. A user has to wait two seconds between starting calls.

## Microphone

Browsers only let a page use the microphone over a secure connection: an `https://` address, or `localhost` in a browser on the Home Assistant machine itself. If you open Home Assistant at a plain `http://` address, the card cannot start a call.

When you add the integration from a plain `http://` address, the setup screen says so. On the card, the message "The microphone needs a secure (https) connection" links to this section.

Constellation cannot set this up for you. A certificate that browsers trust is only issued for a name you own, and the name has to be known to your network, so both are yours to arrange. Pick the route that fits your home.

### You already have an https address

If you use Home Assistant Cloud, a tunnel or your own proxy for remote access, you already have an `https://` address. Open Home Assistant at that address at home too. Calls then pass through that service, and stop working when your internet connection is down.

### A local https address with the Home Assistant add-ons

This gives you an address such as `https://home.example.com` that works on every device in your home and stays inside it. It needs Home Assistant OS or Supervised, and a name you control: your own domain, or a free one from [Duck DNS](https://www.duckdns.org). The steps follow the add-ons' own documentation, which has the details for each DNS provider.

1. Point the name at Home Assistant's address in your home, for example `192.168.1.20`. You can add a record in the local DNS of your router, or an ordinary A record with that address at your DNS provider. Some routers drop answers that hold a home address, which is called DNS rebind protection. If the name does not resolve at home, use the router's local DNS or allow the name there.
2. Install the Let's Encrypt add-on. Set your name under `domains`, `challenge: dns`, and your DNS provider with its API credentials under `dns`. With the DNS challenge, nothing in your home has to be reachable from the internet. Start the add-on. It writes `fullchain.pem` and `privkey.pem` to the `/ssl` folder.
3. Install the "NGINX Home Assistant SSL proxy" add-on, set `domain` to your name and start it. It serves Home Assistant over https on port 443 and leaves your `http://` address working as before.
4. In Home Assistant, under Settings > System > Network > HTTP server, turn on "Trust X-Forwarded-For" and add `172.30.33.0/24`, the network of the add-ons, to "Trusted proxies". Before Home Assistant 2026.8 these are `use_x_forwarded_for` and `trusted_proxies` under `http:` in `configuration.yaml`. Restart Home Assistant.
5. Open `https://` followed by your name. Use that address in the phone app as well.

The Let's Encrypt add-on renews a certificate only when it is started. Add an automation that starts it once a week, then restarts the proxy add-on.

Without add-ons, on Home Assistant Container or Core, any reverse proxy with a certificate does the same. Caddy and Nginx Proxy Manager can get the certificate themselves.

You can also give the certificate to Home Assistant itself, with its two paths under the same HTTP server settings, and skip the proxy. Home Assistant then answers over https only, so everything that uses its `http://` address has to change to `https://`.

### One browser, without a certificate

Chrome and Edge can be told to treat one plain address as secure. Open `chrome://flags/#unsafely-treat-insecure-origin-as-secure`, enter your address, such as `http://homeassistant.local:8123`, choose Enabled and restart the browser. This holds for that browser on that device only. Firefox, Safari and the Home Assistant phone apps have no such setting.

### After that

Use the https address on every device that should make calls. Then allow microphone access when the browser asks. In a phone app, the app also needs the microphone permission.

## Dashboards set up in YAML

The card file has to be listed as a dashboard resource. Most installations manage resources in the interface, called storage mode, and there the integration adds the line itself.

If your resources are set up in `configuration.yaml`, add it yourself:

```yaml
lovelace:
  resource_mode: yaml
  resources:
    - url: /constellation/constellation-card.js
      type: module
```

If you already have a `resources` list, add only the last two lines to it. A line added by hand has no version in its address, so after an update you may need a hard refresh of the browser.

## History

With "Let the voice read the history of your home" turned on, you can ask what happened and why: "when did the garage door open today", "why did the hall light come on", "who turned off the heating".

The answers come from Home Assistant's logbook, up to 10 days back or as far as your recorder keeps. For each change the logbook knows the automation, script, action or person that caused it, and the voice is told that too. It does not know why an automation decided to run, and a press on a wall switch has no recorded cause. In that case the voice says the cause was not recorded.

The voice only gets the history of devices you have exposed to Assist, and at most the newest 40 entries per question. It cannot change or delete history.

This is off by default because history says more about a household than the current state does. See [Privacy](#privacy) before you turn it on.

## Web search

With "Let the voice search the web" turned on, you can ask about things outside your home: "who won the race on Sunday", "is the hardware store open tomorrow", "what is the news about the storm". It works with house control on or off.

When the voice decides it needs a search, Home Assistant sends the search words to OpenRouter. OpenRouter has a small OpenAI model, `openai/gpt-5.4-mini`, search the web with OpenAI's own search and sum up what it finds in a few sentences. The voice reads that answer out and can name the sites it came from. No other company is contacted, and the card still sends nothing.

Each search is billed to your OpenRouter account on top of the call. In tests in December 2026 a search cost about 2 US cents and took two to three seconds.

This is off by default. The voice writes the search words itself from what is said in the call, so they can hold anything that was said. It is told to keep your home, its devices and the people in it out of a search unless you ask for exactly that, but that is an instruction to a model and not a guarantee. See [Privacy](#privacy) before you turn it on.

## The sphere

The "Sphere" option sets what the points of the sphere stand for:

- Points of its own: a cloud of points that stand for nothing. This is the default.
- Your devices, by integration: Home Assistant is the point in the middle. Each integration is a hub near it, and the devices of an integration fill their own part of the sphere around that hub. Lines join each device to a neighbour nearer the hub, so every line leads back to it. A device that is reached through another one, such as a light behind a bridge, is joined to that one.
- Your devices, by room: the same, with a hub for each room and one for the devices that have no room.
- Your devices, by network: the same, with a hub for each kind of network: Zigbee, Z-Wave, Wi-Fi and Ethernet, Bluetooth, Thread and Matter, and one for everything else.
- Your devices, by network, real paths only: the hubs and devices of the choice above, with no line that Home Assistant does not know to be real. See [Real paths](#real-paths).

A larger point is a device with more entities. Disabled devices are left out.

With any of the three device views, each device has the colour of its network while no call is running, and a line under the sphere says which colour is which. A hub has a colour when all its devices are on the same network. During a call the sphere has the colours of the call.

| Network | Colour | How a device is recognised |
| --- | --- | --- |
| Zigbee | Orange | ZHA and deCONZ devices, devices with a Zigbee address, and the devices behind a Hue bridge |
| Z-Wave | Blue | Z-Wave JS devices |
| Wi-Fi and Ethernet | Green | Devices with a network address |
| Bluetooth | Purple | Devices with a Bluetooth address, and Bluetooth integrations |
| Thread and Matter | Pink | Matter and Thread devices |
| Everything else | The sphere's colour | Services, helpers, cloud accounts and devices Home Assistant knows no address of |

The sphere also draws the mesh where Home Assistant knows it. A Z-Wave device is joined to the last repeater of the route it was last reached by, or to the controller when it is reached directly. A Zigbee device of ZHA is joined to its parent, or to the coordinator when ZHA has not yet scanned its neighbours, and routers that hear each other well are joined too. A device whose parent is in another room or integration keeps its own place and gets a line to that parent. Zigbee2MQTT devices arrive over MQTT without their mesh, and Wi-Fi and Bluetooth devices are not joined to an access point or a proxy.

Shapes form the same way with all of these, whatever the size of your home. The card always draws 1,100 points. In a home with fewer devices, the spare points wait unseen on the ones that show and come out of them when a shape forms. In a home with more, the sphere shows the devices with the most entities, and with more than 48 integrations or rooms the smallest share a hub. A sphere drawn from a mesh shows it as it was when the dashboard loaded.

For this, Home Assistant gives the card a list with four numbers for each device: its group, the device it is reached through, how many entities it has, and a number from 0 to 5 for its kind of network. With it comes a list of pairs of devices that hear each other in a mesh. The lists hold no names and no addresses and go only to the card in your browser, see [Privacy](#privacy). Reload the dashboard after you change the option.

### Real paths

With the other choices, most lines only hold a group together: a device is joined to a neighbour nearer its hub. With "real paths only" those lines are gone, and so are the ones from the hubs to Home Assistant. What is left:

| Network | What a line is | Where it comes from |
| --- | --- | --- |
| Z-Wave | Every hop of the last route that worked to a device, and of the one that worked before it | Z-Wave JS |
| Zigbee | Every neighbour a device names: its parent, its children and the routers it hears | ZHA |
| Wi-Fi and Ethernet | From a device to its access point, or to its switch when it is on a cable, and from each access point and switch up to the gateway | The UniFi Network integration |
| Any | From a device to the bridge or hub Home Assistant reaches it through | Home Assistant's device registry |

A device with no line is one Home Assistant knows no path of. That is every Bluetooth device, every Wi-Fi device on a network other than UniFi, a Z-Wave device that has not been reached since Z-Wave JS started, and a Zigbee device ZHA has not scanned. Zigbee2MQTT devices have no lines either. Z-Wave reports routes and not the full list of neighbours, so the two routes are all there is to draw.

The lines are as they were when the dashboard loaded. A phone that has moved to another access point shows there after a reload.

A card can draw a sphere of its own, whatever the option says. Set `sphere` on the card to `integration`, `room`, `network` or `paths`. Two cards on one dashboard can then show two different spheres.

### Looking round the sphere

Set `explore: true` on a card, and `size: xlarge` for room to look, to go into a sphere drawn from your devices. Scroll or pinch to zoom in, and drag to turn the sphere. Each point then has the name of its device beside it, and each hub the name of its integration, room or kind of network. At first only the hubs and the largest devices are named. More names appear the further in you go, as the points move apart. Zoomed in, the sphere stops turning by itself. A tap still starts a call, and a call shows at the full size.

For the names, a card with `explore` on asks Home Assistant for the names of your devices, rooms and integrations along with the numbers. They go to that card in your browser and nowhere else.

## Privacy

The setup screen shows the list below, and setup does not go on until you tick "I understand what is sent outside my network". Until then, nothing is sent, not even the key check.

Constellation contacts one company, OpenRouter. OpenRouter passes what a call holds on to the company that runs the model, which is OpenAI for the models offered here. Nothing is sent anywhere else, and nothing is sent to the developer of Constellation. The card sends nothing outside your network by itself. It only talks to your Home Assistant.

When you save the setup form, and whenever you replace the key, Home Assistant sends:

- Your OpenRouter key, to check that it works.

During a call, and only then, it sends:

- Your OpenRouter key and the name of the model.
- The sound from the microphone of the device you call from, for as long as the call lasts. That includes whatever can be heard in the background.
- Your personality text and the voice you chose.
- With house control on, the names, other names and areas of the devices you have exposed to Assist, and the names and descriptions of your exposed scripts.
- With house control on, the result of everything the voice does or looks up, such as the states and details of exposed devices, lists, and the date, time and time zone.
- With history on, what the voice looks up in the logbook: the times at which exposed devices changed, and the names of the automations, scripts and people that caused the changes. This can show when a door was opened or when someone was home. With history off, which is the default, none of it is sent.
- With web search on, the words the voice searches for. OpenRouter passes them to OpenAI, which searches the web with them and sends back a short answer. The voice writes the words itself, from what was said in the call. With web search off, which is the default, no search is made.
- The name Constellation and the address of this repository, so OpenRouter can tell which app is calling. OpenRouter lists apps with their usage in its [public app rankings](https://openrouter.ai/rankings), so your calls count there under the name Constellation.

As with anything you do online, OpenRouter also sees the public IP address of your home. Replies come back the same way: audio, and the text of what the voice says.

Devices you have not exposed to Assist are never sent. If you reach Home Assistant through a relay such as Home Assistant Cloud, a call passes through it too.

What OpenRouter and OpenAI keep, and for how long, is set by their privacy policies and your OpenRouter account settings.

Two things outside Constellation's own code also use the internet. If you install or update through HACS, HACS downloads the files from GitHub. And Home Assistant itself has its own connections, which this integration does not change.

With the sphere drawn from your devices, Home Assistant sends the card in your browser a list of numbers that says how your devices are grouped and joined and what kind of network each is on, with no names or addresses in it. A card with `explore` switched on also gets the names of your devices, rooms and integrations, to write beside the points. All of this stays between Home Assistant and the card, and is not sent to OpenRouter or anyone else.

Constellation itself stores your key and settings in Home Assistant, and a count of the call seconds used today. It stores no audio and no transcripts. When info logging is on for the integration, Home Assistant's log gets a line for each call with the user's ID, the length and why it ended.

If you turn on debug logging for Home Assistant's own `websocket_api` component, the log also gets the audio of your calls and the text of the replies, because they travel over that connection. Turn it off before a call, and check a log for this before you share it.

The diagnostics download holds the Home Assistant and Constellation versions, today's seconds and your settings, including the personality text. The key is redacted.

Home Assistant adds details of its own to that file: information about your system, such as the operating system, installation type and time zone, the list of your other custom integrations with their versions, Constellation's manifest and setup times, and open issues it has raised for Constellation. Read the file before you attach it to a bug report.

## Known limits

- OpenRouter labels its realtime endpoint alpha. It may change, and calls may stop working until this integration is updated.
- The card and the settings are in English, and shapes follow English words.
- The voice list has not been checked voice by voice against the live service.
- A call needs the page to stay open and awake. A phone call or lock screen that stops audio can end it.

## Tested clients

Setup and live calls have been run on Home Assistant 2026.12. The card has made live calls in Edge on a desktop computer, with a recording played as the microphone. Nobody has yet spoken to it through a real microphone, and it has not been used in an app.

| Client | Status |
| --- | --- |
| Chrome or Edge on a desktop computer | Works in Edge with a recorded question. Not yet tested with a real microphone |
| Home Assistant companion app for Android | Not yet tested |
| Browser on a wall tablet | Not yet tested |
| Safari | Untested |
| Firefox | Untested |
| Home Assistant app for iOS | Untested |

## Troubleshooting

| Message | What to do |
| --- | --- |
| OpenRouter did not accept this key. | Check that you copied the whole key, or create a new one. |
| Could not reach OpenRouter. Check the internet connection and try again. | Check that Home Assistant can reach the internet. |
| OpenRouter is busy right now. Try again in a moment. | Wait a minute. OpenRouter limits how often a key can connect, and its models can be full. |
| Constellation is not set up | Add the integration. See [Set up](#set-up). |
| Calls are limited to administrators | Sign in as an administrator, or turn off "Administrators only". |
| The microphone needs a secure (https) connection | Open Home Assistant at an https address. See [Microphone](#microphone). |
| This browser has no microphone access | Try another browser, and see [Microphone](#microphone). |
| Microphone access was refused | Allow the microphone for this site in the browser, and for the app in the device settings. |
| No microphone was found. Connect one and try again. | Connect a microphone. |
| The microphone could not be started. Close other apps that use it and try again. | Close other apps that use the microphone. |
| The browser did not let the sound start. Tap to try again. | Tap the card again. |
| A call started only just now, or too many are running. Try again in a moment. | Wait a few seconds. If it stays, end a call on another screen. |
| The call reached the longest time allowed. Tap to start another. | Raise "Longest call" if you need longer calls. |
| Nobody spoke for a while, so the call ended. Tap to start another. | Raise "Hang up on silence" if calls end too soon. |
| The call minutes for today are used up. Try again tomorrow, or ask an administrator to raise the limit. | Raise "Daily limit", or wait until tomorrow. |
| OpenRouter did not accept the saved key. An administrator has to enter a new one. | Enter a new key when Home Assistant asks for one on the integrations page, or [replace the key](#set-up) yourself. |
| The OpenRouter key has no access to live voice models. An administrator has to enter one that does. | Use a key with realtime access, see [Requirements](#requirements). Home Assistant asks for a new key on the integrations page. You can also [replace the key](#set-up) yourself. |
| The OpenRouter account is out of credit. Add credit at openrouter.ai and try again. | Add credit. See [Cost and limits](#cost-and-limits). |
| Home Assistant could not get through to OpenRouter. Check the internet connection, or try again later. | Check the connection. OpenRouter may also be down. |
| OpenRouter ended the call. Tap to start another. | Start a new call. If it keeps happening, check the Home Assistant log. |
| Home Assistant stopped the call. Try again in a moment. | Wait for Home Assistant or the integration to finish restarting. |
| Another call started on this screen, so this one ended. | Keep to one call per screen. |
| No sound came from this device for a while. Keep the page open during a call, and tap to try again. | Keep the page open and the screen on. |
| The microphone stopped working. Check it, then tap to try again. | Check the microphone. A phone call or lock screen can also cause this. |
| The connection to Home Assistant was lost. Try again once it is back. | Check the network between this device and Home Assistant. |
| Something went wrong with the call. Tap to try again. | Try again, and check the Home Assistant log. |
| Something went wrong in this card. Reload the page to try again. | Reload the page. |
| Custom element doesn't exist: constellation-card | Reload the page. If your resources are in YAML, see [Dashboards set up in YAML](#dashboards-set-up-in-yaml). |
| The voice says locks, alarms and garage doors are switched off | See [What the voice can control](#what-the-voice-can-control). |

For anything else, open an [issue](https://github.com/ajachierno/ha-constellation/issues). You can download the diagnostics file from the integration's page. Read it before you attach it, see [Privacy](#privacy).

## Licence

MIT, see [LICENSE](LICENSE). The card includes [three.js](https://threejs.org), which is also under the MIT licence.

## Buy me a coffee

Did you find this helpful? Consider supporting additional development:

<a href="https://www.buymeacoffee.com/ajachiernoo" target="_blank">
  <img src="docs/bmc_button.png" alt="Buy me a coffee" height="50">
</a>

<br><br>

<a href="https://www.buymeacoffee.com/ajachiernoo" target="_blank">
  <img src="docs/buymeacoffee_qr.png" alt="Buy me a coffee QR code" width="200">
</a>
