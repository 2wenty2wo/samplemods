# GreasyCratez Scenez 0.2.0

![Scenez](docs/screenshots/scenez.png)

Standalone instrument • own skin • standard MIDI

Pick a mood and a key. Scenez writes a chord progression and plays a landscape of sound under your hands: pad, bass, air, a far
place and shimmer, with a melody layer on top. Hold one key and it plays. No samples: all sound is worked out while you play.

Our own harmony, sounds, look and code.

## Status (honest)

**Tested on an MPC Key 61.** The figures below are from a PC.

- 32,000 chords over all 16 moods with random settings: every note stays in its mood, no interval under a minor third below A3.
  Voices move 1.07 semitones on average from one chord to the next.
- The same seed renders bit for bit. Chords fall on the MPC's beat through tempo changes and jumps (44.1 / 48 / 96 kHz).
- Chord changes are no sharper than the rest of the sound (click test on four pad sounds).
- 48 programs, levelled between -20.3 and -18.9 dB RMS, highest peak 0.89 with a full chord at velocity 127.
- The sounds of a layer are level with each other: spread 0.2 to 2.5 dB (Pad, Bass, Air by mean; Place, Shimmer, Melody by
  their loudest 400 ms; dry, in two scenes). In program 1, Bass sits 5 dB under Pad, Air and Place 12, Shimmer 14.
- CPU on the PC: 2.2 % of one core on average, 2.9 % in the heaviest program. The MPC is several times slower.
- More Sounds: 36 sounds, level within 2.3 dB, in tune over five octaves; eight keys at once take up to 3.5 % of one core.
- With keys, melody and controllers played, all 91 sound controls change what is heard (`build/probe knobs`).
- Validator, host simulator, preset report, logo check and UI preview clean; native, arm32 and arm64 builds.
- Does not run on the MPC Sample (that one takes effects only).

## How to play it

1. **Hold a key.** Program 1, First Light, starts at once. Keys below middle C (C3 on the MPC) choose the root; let go and it fades.
2. **Play from middle C up** for a melody; it is moved onto the notes of the mood.
3. **Want another melody sound?** On page KEYS turn **MORE SOUNDS**: pianos, organ, leads, brass, harp, guitars, koto, mallets, bells,
   strings, woodwinds, drums. At **Off**, SOUND above it chooses, as before.
4. **Turn MOOD** (first Q-Link). The sky changes and so does the harmony.
5. **NEW SCENE** writes another progression. **SHUFFLE** picks other sounds; the padlocks keep a layer as it is.
6. **Touch a frame** on the film strip to jump to that chord.

Keys (page KEYS): **Auto** runs with the transport, **Hold** plays while a key is down, **Chord** makes each white key a chord of
the mood and the low keys (C1 upwards, meant for pads 1-16) the chords of the scene, **Free** starts and stops on a key press.

## Pages

| Key | Page | Columns |
|---|---|---|
| 1 | SCENE | MOOD, TIME, LAYERS, FEEL (these 16 are also the Q-Links in Program mode) |
| 2 | LAYERS | sound, level, tone and motion of the four layers |
| 3 | MOTION | filter speeds and sweeps, shimmer, breathing |
| 4 | CHORDS | how the progression is written, voiced and played, the bass line |
| 5 | SPACE | mix type, echo, hall, output |
| 6 | KEYS | key mode, melody and More Sounds, shape, hands and echo |

## Install

Copy the folder `GreasyCratez - VST - Scenez` to a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with External
plugins enabled (Preferences -> Enhancements (Beta) -> Enable Enhancements and External Plugin Support).

## Not measured

CPU on the MPC.

## Build

`python tools/build_all.py`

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

- 0.2.0: More Sounds, 36 new melody sounds on page KEYS, off by default. Saved projects do not change.
- 0.1.0: first public release.

## Licence

MIT, Copyright (c) 2026 GreasyCratez. See [LICENSE](LICENSE).
