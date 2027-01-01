# GreasyCratez Tribal Samplez 0.1.2

![Tribal Samplez](docs/screenshots/tribal-samplez.png)

Twelve-part sample drum machine • sixteen step keys • slicing • resampling • eleven effects • 64 patterns

The teal member of the Tribal family: the Tribal Drumz case and workflow, playing samples. Press PLAY, tap keys, turn knobs.

## What is in it

- **Nine one-shot parts** (1, 2, 3, 4, 5, 6A, 6B, 7A, 7B). Parts 1 and 3 keep a stereo file's two sides. 6A cuts 6B and back; so do 7A and 7B.
- **One Slice part**: cuts a loop into 16 to 64 pieces and lays them over the steps. The loop follows the tempo and keeps its pitch.
- **One Accent part.**
- Per part: **Pitch** (2 octaves each way, speed changes with it), **Filter** (low-pass), **Level, Pan, Start, End, Reverse, Effect**, Roll, Mute.
- **One effect per pattern**, on or off per part, two knobs: Reverb, Flanger/Chorus, Phaser, Ring Mod, Pitch Shifter, Compressor, Distortion,
  Decimator, Isolator, Resonant Filter, Wah. Then **one cross-fed delay**, free or in steps.
- **Motion**: record knob moves for each part, the effect and the delay.
- **64 patterns** (32 filled with our own rhythms, 32 empty), a **song** of 64 places, level, pitch, roll and chance per step.
- **32 sample slots**, 40 sounds of our own, your own WAV files, and **Resample**.
- Silent until you play or start it. Stop, the MPC stopping and All Notes Off end everything.

## Your samples

An MPC instrument has **no audio input**, so this plugin cannot sample from a mic or line. Instead: record with the MPC's own sampler, save the
sound as a WAV to a drive, then on the **SAMPLE** page browse to it and press **Load**. **Resample** records this plugin's own output into a free
slot and saves it as `Tribal Samplez Samples/Resample NNN.wav` on the drive. It never writes over a file.

- WAV only. The first 30 s of a file are used. All slots together hold about 109 s mono (54 s stereo); a file over that is refused.
- A project keeps the file paths, not the audio. A file that has gone is shown as `?name`; the rest plays on.
- **Without a touch screen:** put the files in `Content/Banks` inside the plugin folder. On the SAMPLE Q-Links turn **Part** to the part, then **Sample Bank** to a file: it loads into that part's slot at once. Added files? Turn the knob back to None and it looks again. Updating the plugin replaces that folder, so keep a copy of your files.
- A resample stops after one pass of the pattern (running), or after 1.5 s of silence or a second press (stopped), 10 s at most.

## Start here

1. Press **PLAY** on the panel, or start the MPC.
2. Tap a **Part Select** key: the sixteen keys show that part's steps.
3. Tap some steps. Turn **Pitch**, **Filter**, **Start**.
4. **SAMPLE** page: **Slot -/+** gives the part another sound; browse and **Load** your own.

## Pages

| Key | Page |
|---|---|
| F1 | **PANEL**: the chosen part, effect, delay, Part Select |
| F2 | **STEPS**: sixteen faders for step values and motion |
| F3 | **GRID 1** / **GRID 2**: every part, sixteen steps |
| F4 | **SAMPLE**: slots, files, Resample, Pieces and Sensitivity |
| F5 | **SONG** |
| F6 | **MIX** / **PADS** |

Sequencer, Shift keys, dial, WRITE, MIDI note modes and PADS work as in Tribal Drumz. MIDI Notes "Pads" from note 36: ten parts, accent, solo,
reverse, effect, roll, mute; the keys above play the chosen part in tune. In "Chromatic", with the Slice part chosen, each key is one piece.

## Status (honest)

**Status: 0.1.0, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

- PC checks (`python tools/probe.py`): all pass. Processor about 2.4 % of one PC core with every part, the reverb and the delay. The load on the MPC has not been measured.
- Memory: about 12 MB for a new project, about 40 MB at the sample cap (by calculation; not measured on a 32-bit MPC).
- An **instrument**: it does not run on the MPC Sample. No MPE, no MIDI out, no desktop window layout.
- All sounds, patterns and art are our own.

## Install

1. Copy the folder `GreasyCratez - VST - Tribal Samplez` into `VST2 Plugins` at the top of an MPC drive.
2. The MPC needs **MPC OS 3.10.1 or later**, with **Preferences → Enhancements (Beta) → Enable Enhancements** and **External Plugin Support** on.

## Build

```bash
python tools/build_all.py
```

Needs the MPC Plugin SDK two folders up, Python with Pillow and NumPy, and zig. Blender only to bake the panels again (`python tools/bake.py`).

## Changes

- 0.1.2: a `Banks` folder inside the plugin folder, with a Sample Bank knob on the SAMPLE Q-Links beside Part, so your files load without a touch screen. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- 0.1.1: the starting Volume is 56 % instead of 80 %, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume.
- 0.1.0: first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Code, sounds (`tools/make_content.py`), pictures and patterns are our own. Fonts: David Libre, Linux
Libertine and Titillium Web (SIL Open Font License, texts in `tools/fonts`). Not connected to or endorsed by any maker of instruments.
