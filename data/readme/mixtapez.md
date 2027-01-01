# Mixtapez

![Mixtapez](docs/screenshots/mixtapez.png)

A synthesizer made of worn-out media, for Akai MPC standalones. Three tracks, each an analog-style oscillator, a factory
recording or **your own WAV**, run at half speed, backwards or stretched, and then go through four machines nobody has
serviced: a cassette, a VHS deck, a record and a skipping disc. HALF, STOP, REWIND, SKIP and FREEZE are keys on the front,
and one **Age** knob turns the wear of all four machines up or down.

![Mixtapez, MEDIA page](docs/skin-preview/6-MEDIA.png)

## Status

- **0.1.0, first release. Tested on an MPC Key 61.** The measurements below were made on a PC.
- **It reads files and runs a worker thread.** Mixtapez opens its recordings in `Content/Tapes` and any WAV you browse to,
  and prepares them on a background thread. It reads files only, and never writes, deletes or changes anything on a drive.
- Checked on a PC: every key in tune, loops clean, sounds change under held notes without a click, each knob on MEDIA
  measured one by one, random settings stay bounded, programs levelled to -17 dB, a saved project finds its WAVs again.
- **CPU** on a PC: 12 notes on three tracks with every machine and effect use about 1.6 % of one core. An MPC is several
  times slower and has not been measured.

## Requirements & Install

- Copy the folder `GreasyCratez - VST - Mixtapez` into a `VST2 Plugins` folder at the top of an MPC drive.
- **MPC OS 3.10.1 or later**, with **Preferences → Enhancements (Beta) → Enable Enhancements** and
  **External Plugin Support** switched on.
- Mixtapez is an **instrument**: it does **not** run on the MPC Sample. It takes about 65 MB on the drive.

## Pages (vertical Q-Link columns of four)

| Key | Page | What is on it |
|---|---|---|
| F1 | **DECK** | The television, the transport keys, the three sounds with < > · MAIN Volume, Cutoff, Age, Reverb · SOUND 1 to 3, Varispeed · SPEED 1 to 3, Release |
| F2 | **TRACKS** | Level, Tune, Fine, Pan for each track · Voicing, Glide, Velocity, Bend Range |
| F2 again | **SHAPE** | Plays, Thick, Stretch, Start for each track · Vibrato, Drift, Width |
| F3 | **LOAD** | File browser · Load To, Browse · Levels |
| F3 again | **PRINT** | Root, Pitching, Fill, Cut In for each track · Colour |
| F4 | **MEDIA** | CASSETTE Wobble, Crinkle, Hiss, Wear · VHS Tracking, Static, Buzz, Smear · RECORD Warp, Crackle, Rumble, Needle Jump · DISC Skip, Skip Length, Read Errors, Old Converter |
| F4 again | **MOTOR** | Stop Time, Rewind Speed, Freeze Size, Wheel To · Tape Stock, VHS Speed, Record RPM, Mains · Skip Grid, Kind, Chop · Noise Level, When, Tone |
| F5 | **SYNTH** | Filter, two envelopes, LFO |
| F5 again | **ARP** | Two arpeggiators, Swing, Hold, Step Filter |
| F6 | **SPACE** | Drive, Bass, Treble, Chorus · Echo · Reverb and Shimmer |

**The transport keys.** *HALF* drops the whole machine to half speed, an octave down. *STOP* lets the motor run down and
back up. *REWIND* plays the last seconds backwards. *SKIP* repeats a moment, like a scratched disc. *FREEZE* holds a moment still.

**Speed** is for one track: Quarter, Half, Normal, Double, Reverse, Half Reverse. **Stretch** (SHAPE) slows a recording
without changing its pitch. **Varispeed** moves everything at once.

## The sounds

Five oscillators (Saw Stack, Pulse Stack, Soft Triangle, Hollow Reed, Glass Tone) and twelve recordings (Warm Pad, Slow
Strings, Dusty Choir, Tape Flutes, Muted Guitar, Felt Piano, Tine Piano, Home Organ, Music Box, Sunday Brass, Bowed Glass,
Night Bells). **Royalty free**: the recordings are made from our own instruments and nobody else's:
[Content/Tapes/CREDITS.txt](Content/Tapes/CREDITS.txt).

50 programs, from Found In The Attic to Chewed. **Your Own Mixtape** has three empty tracks (silent until you load
something); **Init** is one plain saw with Age at zero.

## Your own samples

1. Make a folder called **`Mixtapez Samples`** at the top of any drive and put WAV files in it, or browse to them anywhere.
2. Open **LOAD** (F3). **Load To** picks the track. Touch a line to load that file or open that folder.
3. For a whole folder, put it on the middle line and press **FOLDER**. Files with a pitch go to the keys nearest to it;
   files without one, such as drum hits, go one to a key.

Then make it fit on **PRINT**: **Root** (Auto listens for the note; turn it by hand if it guessed wrong), **Pitching**
(*Tape Speed*: high notes are short; *Same Length*; *Keep Voice*: the same, without chipmunks), **Fill** (loop it or play it
once), **Cut In** (skip the start) and **Colour**.

- **WAV only**, mono or stereo (a track is mono), 16 / 24 / 32 bit; up to **16 seconds** from Cut In are used.
- **LOCK** keeps your sounds while you try the programs on them.
- A project remembers where your file is, not the audio, so keep it there. If it is gone, the status line says so.

**Or without a touch screen:** put the files in `Content/Banks` inside the plugin folder. On LOAD, set **Load To** (Track 1, 2 or 3) and turn **Bank** to a file: it loads there at once. Added files? Turn the knob back to None and it looks again. Updating the plugin replaces that folder, so keep a copy of your files.

## Honest limits

- WAV files only; no recording inside the plugin, and no MPE.
- One recording per key area: a single sample far from its root sounds like a stretched sample.
- The television is a drawn picture that follows what the machine does. It does not show the audio.
- The arpeggiators and SKIP follow the song; when it stands still the arpeggiators start with your first key.
- Standalone MPCs only: no build for the MPC desktop software.

## Build

```bash
python tools/build_all.py
```

`python tools/run_probe.py` runs the sound tests, `python tools/spectrum.py` plays every program, and
`python tools/files_test.py` loads real files on Linux (WSL). The plates in `tools/chassis/` are baked with Blender 5.1
(`tools/panel_paint.py`, then `tools/render_plates.py`). How it works inside: [docs/DESIGN.md](docs/DESIGN.md).

## Changes

- **0.1.1**: a `Banks` folder inside the plugin folder, with a Bank knob on the LOAD Q-Links, so your files load without a touch screen. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
Fonts: Barlow Semi Condensed, Titillium Web and Silkscreen (SIL Open Font License), in `tools/fonts/`. DSP, skin and
programs are original; not affiliated with or endorsed by any other maker.
