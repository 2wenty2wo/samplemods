# GreasyCratez Vowelz 0.1.2

![Vowelz](docs/screenshots/vowelz.png)

Standalone instrument • own skin • version 0.1.2

**Tested on an MPC Key 61.**

A synth made of modelled human voices, with voice grain and voice FM. Up to eight singers a key, each with their own throat,
timing and place in the room. Nothing is sampled: every sound is calculated.

## Pages
| Page | What is on it |
|---|---|
| VOICE | enough to play: Voice A, Voice B, Morph, Vowel · Size, Effort, Breath, Vibrato · Singers, Cascade, Harmony, Detune · Filter, Motion, Character, Space |
| SINGERS | what voice A and voice B each do (pitch, onset, body) |
| GRAIN / FM | the voice as a grain cloud, voice FM, wave scan, pluck, overtone |
| CHOIR | how singers enter, harmony, key and scale, wheel, aftertouch, vibrato |
| SHAPE | envelopes, filter, two LFOs, onsets |
| SPACE | room, echo, old-machine dirt, output |

On VOICE the picture is live: the mouth of the plaster face takes the vowel's shape, breath lines leave it (one per singer
while it sings), and the face is a touch pad (across: vowel, up: effort).

24 voices per layer: sung, soft, bright, opera, belt, breathy, choir, whisper, hum, nasal, throat, overtone, fry, cloud,
freeze, grains, FM voice, FM growl, FM bell, vowel wave, wave scan, pluck, beatbox, swarm. 48 programs; the first one is meant
to be nice untouched.

Playing: aftertouch adds effort, the mod wheel moves the vowel (or vibrato), pitch bend and sustain work. No MPE.

## Install
Copy `GreasyCratez - VST - Vowelz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, and Preferences →
Enhancements (Beta) → Enable Enhancements and External Plugin Support. Instruments do not run on the MPC Sample.

## Not measured
The CPU load on an MPC (all figures behind the design are from a PC).

Build: `python tools/build_all.py`. The plates in `tools/chassis/` are baked with Blender (`tools/render_plates.py`).

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Changes

- 0.1.2: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- 0.1.1: switching presets quickly is much lighter on the MPC. A pick no longer clears the long sound memories in one go, and only the knobs that changed are sent to the screen, once you stop on a preset. The sound, the parameters and the presets are the same.
- 0.1.0: first public release.

## Licence

MIT, Copyright (c) 2026 GreasyCratez. See [LICENSE](LICENSE).
