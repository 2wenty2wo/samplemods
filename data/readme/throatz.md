# Throatz

![Throatz](docs/screenshots/throatz.png)

A voice changer for Akai MPC, by GreasyCratez. Put it on a vocal track (or a live input) and turn the voice into someone
else, several people, or a machine. Effect, stereo in / out. All DSP and artwork is our own.

## Start here

The first page, THROAT, is enough for most sounds:

| Knob | What it does |
|---|---|
| **Pitch** | two octaves up or down in semitones, without the chipmunk sound |
| **Formant** | the size of the throat, apart from the note: down for giants, up for children |
| **Mode** | Natural keeps your tune. Tuned pulls it to the Key and Scale on TUNE. Robot holds one note |
| **Growl** | every other beat of the vocal cords is weaker, so an octave below appears |
| **Harmony, Doubler, Vocoder, Talk Box** | four layers that run side by side with the voice |
| **Echo, Reverb, Mix, Volume** | the way out |

The mouth opens with your voice. Under it: the note it hears and the note it sings.

## The other pages

| Page | Columns |
|---|---|
| TUNE | **TUNE** Key, Scale (9), Speed (100 = hard tuned), Robot Note. **PITCH** Fine, Link (the throat follows Pitch: +100 is a tape machine), Vibrato, Vib Rate. **CHARACTER** Rasp, Breath, Nose, Shake. **TIME** Freeze (holds the vowel), Stutter, Backwards, Drag |
| HARMONY | three singers with Interval, Level, Formant and Pan; they stay in the Key and Scale. **ALL SINGERS** Human, Glide, S Sounds, Size |
| DOUBLER | **CROWD** 2 to 8 Voices, Detune, Time, Width. **LOOSE** Drift, Throats, Octaves, S Sounds. **ENSEMBLE** string-machine style chorus. **CHOPPER** in time with the song |
| CARRIER | the synth inside the vocoder and the talk box. It follows the note you sing or stays on one, and plays chords (Key Triad and Key 7th stay in the scale). 8 to 24 bands, with Shift, Ring, Rise, Fall, Tilt and Wide |
| ROBOTS | levels for the plain Voice, the Computer (an 1980 speech chip) and the Whisper, and the controls of all three machines |
| FX | **INPUT** Low Cut, Gate, Squeeze (compressor), De-Ess. **COLOUR** Drive, Low, High, Width. Echo in time with the song, Reverb |
| BENT | our circuit-bent voice box: Crack, Jumble, Leak, Starve, Xtal, Bit Rot, ROM, and Bend, which switches it all in |

Every column is one Q-Link column, top to bottom. 58 programs, six of them bent.

## Good to know

- **One voice at a time.** It follows the pitch of a single singer or speaker. Chords, a full mix or a lot of room sound
  confuse it: the pitch jumps. The vocoder and the whisper do not mind.
- **It adds about 15 ms.** The dry side of Mix is delayed by the same time, so Mix never phases, but the whole track is
  that much late, and the MPC is not told. Nudge a recorded track 15 ms earlier if it matters.
- **An effect gets no notes on the MPC**, so the vocoder is not played from the pads. It follows your singing, or stays
  on Note and Chord (which can be automated).
- Level: whatever program you pick, the result is steered to about the loudness of what comes in.
- Tuned mode does not know the key of your song. Set Key and Scale.

## Install

Copy the folder `GreasyCratez - VST - Throatz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must run
MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support).

On an **MPC Sample** it runs as a Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through its microSD card in SD Card Access mode. The six knobs there: Pitch, Formant, Mix;
with SHIFT: Doubler, Vocoder, Harmony.

## Status

0.1.1. Tested on an MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-28; not tried on an MPC Sample.

- The automated tests use computer-generated speech, that speech bent into a tune, and synthetic vowels from 82 to 523 Hz.
- CPU on the MPC is not measured. On a PC a program takes about 1 to 2 % of a core, with single blocks up to 15 %; the MPC's
  ARM core is several times slower.

## Build

`python tools/build_all.py` with Akai's MPC Plugin SDK 1.2, Python with Pillow and NumPy, and Zig. The panel and the
mouth are Blender renders, checked in under `tools/chassis/` and `art3d/mouth/`; the build does not need Blender.

## Changes

- **0.1.1**: switching presets quickly is much lighter on the MPC. A pick no longer clears the long sound memories in one go, and only the knobs that changed are sent to the screen, once you stop on a preset. The sound, the parameters and the presets are the same. Tested on the MPC Key 61.
- **0.1.0**: first release.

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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez. Fonts in the pictures: SIL Open Font License
([NOTICE](NOTICE), `tools/fonts/`).
