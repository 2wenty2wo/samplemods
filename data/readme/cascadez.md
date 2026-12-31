# Cascadez 0.1.0 · GreasyCratez

![Cascadez](docs/screenshots/cascadez.png)

A stereo reverb that pours into a fuzz with a dying supply. The reverb makes its own clean mix, the whole of that goes into the
fuzz, and Mix picks between the two. Starve the fuzz with Sag and the tail splutters, gates and falls apart.


## Controls

| Control | What it does |
|---|---|
| Volume | The whole pedal |
| Mode | Hall, Spring or Lofi (a dark, clocked bucket line) |
| Amp | What follows the mix: Flat, Murk (dark preamp) or Raw (rough, hot preamp) |
| Mix | Clean reverb mix to fuzz |
| Sag | Starves the fuzz's supply: splutter, gating, dying battery |
| Decay | Short reflection to a very long tail. The screen shows the seconds: up to 20 in Hall and Spring, 17 in Lofi |
| Drive | Light overdrive to high gain |
| Level | Dry to fully wet, into the fuzz |
| Engage | The footswitch. Bypass is bit-exact |

## Pages and Q-Links (MPC Key 61, columns top to bottom)

| Page | Column 1 | Column 2 | Column 3 |
|---|---|---|---|
| PEDAL | Decay, Level, Pre-delay, Mode | Drive, Sag, Tone, Low Keep | Mix, Duck, Volume, Amp |
| MOVE | Rate, Depth, Sync, Shape | Env, Attack, Release, Target | Width, Drift, Freeze, Engage |
| BENT | Battery, Kick, Clock, Loop | Bias, Relay, Tail, Bend | |

PEDAL is the pedal and its deck. The picture above the deck follows Sag. Tap a toggle on the pedal to step through its three places.
**Tone** is on the fuzz, **Low Keep** lets the lows go round it, **Duck** holds the reverb down while you play.
**MOVE**: an LFO (free or synced to the project) and an envelope follower, each able to move Sag, Drive, Mix, Decay or Tone.
**Freeze** holds the tail. **BENT**: turn on BEND first; with Bend off nothing on that page changes the sound.

## Programs

Init; Night Falls, Clean Spillway, Cathedral Moss, Seasick Choir; Surf Wreck, Tin Waterfall, Drip Feed, Rusted Anthem; Bucket Brigade,
Cracked Cassette, Boom Bap Dust; Dead Battery, Splutter Kit, Full Pour, Sub Melt, Gravel Keys; Murk Below, Test Bench Scream; Tide Gate,
Hit To Open, Eighth Note Undertow, Slow Weather, Swell Bloom; Bent: Flat Cell, Kicked Tank, Snake Eats, Backwater, Relay Race.

## MPC Sample (Knob FX)

| Knob | Main | Init | Shift | Init |
|---|---|---|---|---|
| 1 | Decay | 56 (about 3 s) | Drive | 55 % |
| 2 | Sag | 48 % | Level | 42 % |
| 3 | Mix | 42 % | Mode | Hall |

## CPU and memory

On a PC (one core of this computer, 44.1 kHz): 1.3 to 2.1 % as loaded, at most 2.2 % with everything on. Not measured on an MPC.
Delay memory is allocated once when the plugin loads; nothing is allocated while it runs.

## Not in it

No MIDI (effects get none on the MPC), no expression or CV input, no pedal preset slots (use the MPC's). No Sounds mode tile (effect).

## Installation

Copy **GreasyCratez - VST - Cascadez** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or newer. Under Preferences →
Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart. Load as an insert.

MPC Sample uses Knob FX on firmware 1.4.0 or newer. Copy via microSD in SD Card Access mode and enable MIDI Config → Dev
Enhancements (Beta) → Custom Plug-In Support.

## Status

0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; processor load on an MPC is not measured.

## Changes

- **0.1.0**: first version.

Build with `python tools/build_all.py` from this project in the GreasyCratez SDK checkout on Windows.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Barlow Semi Condensed and Titillium Web under SIL OFL in tools/fonts.
