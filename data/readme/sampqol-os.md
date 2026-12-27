# SampQOL: free mod for the Akai MPC Sample

SampQOL is a free mod for the Akai Professional MPC Sample. It adds up to
16 drum tracks, a step sequencer, a mixer with inserts, 128-slice chop, stem
export and more to the stock app.

- It starts from the SD card. It does not change the stock firmware.
- One SD card works on MPC Sample firmware 1.3.0.12 and 1.4.0.8. The mod
  finds the firmware by itself.
- Firmware 1.4: at each start, the MPC asks if it can start SampQOL.
  Push Yes for SampQOL, or No for stock. Firmware 1.3.0.12: with the SD
  card in, SampQOL starts by itself. Without the SD card, the MPC starts
  as stock.
- Tested on the MPC Sample with firmware 1.4.0.8 and 1.3.0.12.
  MPC One, Live and X are not tested yet.
- Some functions work only on firmware 1.4.0.8: see
  [Firmware 1.3.0.12](https://snarebes.github.io/SampQOL-OS/#firmware-13012)
  in the manual.

**This is beta software. Back up your projects before you use it.**
A failed project load can delete samples. Read "Project safety net" in the
manual.

## Features

**Sequencing**
- Up to 16 drum tracks, each with its own 8 banks
- Step Edit: a Pad View with a step sequencer, and a Track View with one row for each track
- Record pad mutes and track mutes into a sequence. Each sequence keeps its
  own track mutes, as on the MPC Live
- Mute Quantize: pad mutes, track mutes and UNMUTE ALL wait for the next
  grid line, so a mute starts on the beat
- Note Repeat, Cut and Paste in Step Edit
- Step Edit: mute single notes, Humanize a programmed beat, transpose
  notes, zoom from a quarter bar to 32 bars
- Pad View Spread: the notes of a chopped pad on rows by slice or Tune
- Pad mutes and time signature for each sequence
- Automate: fade the volume, low-pass or high-pass filter in or out
  (Linear, Log or S-Curve), erase all automation at once
- Select, name, explode and delete tracks and sequences. Duplicate a track
- Move a track: hold **PAD BANK** and push **-** or **+**
- MPC 3000 timing + swing: record on the 96 PPQN grid of the MPC 3000,
  with its swing
- Mute groups for tracks and submixes. Mute Type: Audio (stops at once) or
  Event (the notes ring out)

**Mixing and export**
- Mixer with inserts on pads, tracks, 8 submixes and the master (**PAD FX**)
- Firmware 1.4: VST2 effect plugins (for example the free HS Effects of
  Henry Skillz) as Knob FX and as insert effects
- A 3-band kill EQ for each pad, with a live spectrum
- Sidechain with the Mother Ducker. More insert effects: AIR Compressor,
  AIR Stereo Width, AIR Lo-Fi and AIR Pitch Shifter
- 16 USB Outputs: each track or submix on its own channel in your DAW
- USB 48 kHz, for phones that mix at 48 kHz
- Export the mixdown and stems
- Resample one pad, with or without its Pad FX
- Effect presets: load and save presets of plugins and stock effects, also
  the MPC 3 factory presets
- Multi-Core Audio: drum and keygroup tracks play on 3 CPU cores, so
  heavy projects click less

**Sampling and chopping**
- Layers: one pad plays up to 8 samples, together, by velocity, one after
  the other or at random
- Vintage MPC sound: record, resample and play with the 12-bit /
  29.76 kHz sound of an old sampler
- Chop Mode with 128 slices, Link Slices and Extract
- Chop guard: after you edit slices by hand, a new Chop Type asks first.
  You do not lose your chops by accident.
- Sample Tail
- Stems Separation on the MPC: split a sample into drums, bass, vocals and
  other
- To Seq and Looper in Sample Record
- Up to 3 insert effects on the input, and an Input strip in the Mixer
- Record the rear inputs and the USB audio at the same time
- Tuner: tune a sample, set its root note and find its key. A new sample
  gets its key at once (Auto Key)
- Preview samples with their own preview volume, also next to the sounds of
  your kit, and make new folders in Sample Select

**Playing**
- Keygroups: play one sample over the pads in a scale, with chords, an Arp
  and a piano roll
- 16 Levels with Scale, Chord and Arp
- Keys: play samples chromatically from a MIDI keyboard, with a root note
- MIDI out for each track, on its own MIDI channel
- MIDI Learn: an external MIDI controller controls the buttons, pads,
  knobs and the FADER of the MPC, and the mixer (volume, pan and solo of
  each track and submix)

**Workflow**
- Undo and Redo with a counter ("Undo 2/7")
- Settings page, Knob FX List and Insert FX List
- Change the Knob FX on any screen: hold **KNOB FX** and turn the encoder
- Template for a new project, random project names
- COPY a pad with its notes and automation, in all sequences, also to
  another track
- Metronome sound and volume
- Load Kit from Sample Select: a drum or keygroup program (.xpm), a
  .mpcsample kit or the .xtd track of an MPC 3 expansion. Expansions on
  the SD card show in Sample Select
- Save a drum track as a drumkit, or a keygroup track as a keygroup
  program, with all samples and effects
- Type names on the pads, as on a phone
- Multi Select: change several pads at once, on the SAMPLE screen and in
  the Mixer
- Screen Mirror: see the MPC screen live in a browser on your computer.
  For blind users, the screen reader of the computer reads it aloud

This list shows only the main features. SampQOL has many more: see
[Manual and changes](#manual-and-changes).

## Buttons that work differently

- **SHIFT** + **SAMPLE** opens the Pad View. Stock: Input Config.
- **PAD FX** opens the Mixer. Stock: Pad FX.
- Pad FX: **SHIFT** + **PAD FX** (Flex Beat), then **B2**. Or set
  **Settings > Shortcuts > Shift+PAD FX** to Pad FX.
- While the **KNOB FX** bar shows, **B3** turns the Knob FX on or off
  (Bypass). **SHIFT** + **B3** does the stock function.
- Select a track: hold **PAD BANK** and turn the encoder.
- Or select a track with **SHIFT** + **PAD BANK** + pad 1-16.
- **SHIFT** + **PAD 6** opens MIDI Learn. Stock: Half Speed.
- **Settings > Shortcuts** gives back the stock screens.

## Download

Download the zip from [Releases](../../releases). Use the file with the
highest version number. The release notes show the SHA256 of the zip.

Download SampQOL only from [Releases](../../releases) or from
[beatops.io](https://beatops.io). Do not upload or share the zip (see
[LICENSE](LICENSE)).

## Install

1. Check the MPC. Start the MPC **without** the SampQOL card. Push
   **SHIFT** + **PAD 8** (MIDI Config). The top right of the display must
   show **v1.3.0** or **v1.4.0**. With **v1.4.0**, the firmware must be
   1.4.0.8. If you are not sure, install 1.4.0.8 with the updater of Akai.
   (When SampQOL runs, it shows the SampQOL version there.)
   Firmware 1.3.0.12 cannot open a project that firmware 1.4 saved: keep a
   copy of your projects before you change the firmware.
2. Unzip the zip file. Copy the file `autorun.sh` and the folder `autorun`
   to the root of an exFAT microSD card. Copy both on all firmware.
3. Do the steps for your firmware below.

Firmware 1.4 (v1.4.0):

1. Turn on Developer Mode. Start the MPC without the card. Push **SHIFT** +
   **PAD 8**, then **B2** (Settings). In **DEV ENHANCEMENTS (BETA)**, set
   **Dev Enhancements (Beta)** to On, then **Developer Mode** to On. Push
   **OK** at each warning.
   **Warning:** Developer Mode lets a computer on the USB cable change all
   files on the MPC, without a password. Connect the MPC only to a computer
   that you trust. See ["Is it safe?"](https://snarebes.github.io/SampQOL-OS/#is-it-safe)
   in the manual.
2. Turn off the MPC with the power button and push **Yes**. The MPC keeps
   Developer Mode only after this power off.
3. Put the card in the MPC. Turn on the MPC.
4. The MPC asks "Autorun script ... Do you want to run it now?". Push
   **Yes** at once: the question shows for about 1 second only. Missed it?
   Wait until the project is loaded. Then take the card out and put it back
   in: the MPC asks again.

Firmware 1.3.0.12 (v1.3.0):

1. Turn off the MPC. Put the card in the MPC. Turn on the MPC.
2. SampQOL starts by itself. You do not push a button.

Update from an earlier version: delete the file `autorun.sh` and the folder
`autorun` from the card. Then copy the new ones (step 2). Your settings
stay: `mpcqol.conf` is on the top level of the card, not in the folder
`autorun`.

Go back to stock: turn on the MPC without the card. On firmware 1.4, you
can also push **No** at the question. To use the card on stock, rename the
file `autorun.sh` (for example to `autorun-off.sh`). Put the name back to
start SampQOL. Before you stop using SampQOL, save your project:
stock does not open the last SampQOL project by itself.

If the MPC hangs at start-up: hold the power button until the MPC goes off,
then remove the card. See Troubleshooting in the
[manual](https://snarebes.github.io/SampQOL-OS/).

## Manual and changes

- [Manual](https://snarebes.github.io/SampQOL-OS/): all features, the safety
  net and troubleshooting. The zip also has the manual (`Manual.html`).
- [Release notes](https://beatops.io/sampqol/changelog) and
  [CHANGELOG](CHANGELOG.md): what changed in each version.

## Report a problem

Open an [issue](../../issues). Give the firmware version, the SampQOL
version and what you did.

## Source code

SampQOL is closed source for now. When Akai shares more about its open
firmware plans, I will decide about the source.

## Support me
I'm Snare Bes, a producer. I built SampQOL to improve my own quality of life on the MPC Sample. It is free and stays free.

Want to support SampQOL? [Leave a tip](https://beatops.io/donate), or check out [BeatOps](https://beatops.io), my other project. Beat finished? BeatOps uploads it to YouTube, BeatStars and SoundCloud in a couple of clicks. It makes the video, thumbnail and tags for you. You can start for free.

## License

SampQOL is freeware, not open source. See [LICENSE](LICENSE).

You may study and modify SampQOL for your own use. Made a modified version
and want to share it? Ask first: open an [issue](../../issues).

SampQOL (c) 2026 Snare Bes. All rights reserved.
Akai Professional, MPC and MPC Sample are trademarks of inMusic Brands, Inc.
SampQOL is not affiliated with, endorsed by or supported by inMusic
Brands, Inc. or Akai Professional.
