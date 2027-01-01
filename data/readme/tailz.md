# Tailz

![Tailz](docs/screenshots/tailz.png)

A convolution reverb for Akai MPC, by GreasyCratez, whose tail is an instrument. Seventy-six spaces, from a good concert hall to
a toilet, a shower and a kitchen sink, or your own WAV and AIFF files. Then choose where in the tail the effects begin: grains,
stutter, skipping, drive, flanger, chorus, tremolo and age work **on the reverb itself**, and leave the first reflections
alone. Effect, stereo in / out.

## Start here

- **SPACE A** is the room. The arrows beside its name step through all of them.
- **DECAY** shows the real length in seconds. Most rooms go up to 20 seconds without running out.
- **FX START** says where in the tail the effects begin. 0 % is at once; 30 % keeps the room clean and lets the end fall apart.
  In the picture, mint is untouched and coral is where the effects are.
- Now turn up **GRAIN**, **STUTTER**, **SKIP**, **DRIVE**, **FLANGER**, **CHORUS** or **TREMOLO** on the next pages.
- **MORPH** goes from Space A to Space B, for example from a toilet to a cathedral.
- **FEED** sends the tail back through the room. **CLOUD** adds a second, algorithmic reverb up to 60 seconds long.
- **FREEZE** holds the tail. **CAPTURE** turns any sound from your track into the space: press, play it, press again.
- 58 programs: ordinary reverbs first, then long ones, wet rooms, effects in the tail, and a few that start bent.

## The pages

| Page | What is on it |
|---|---|
| TAIL | Space A and B, Morph, Size / Decay, Pre-Delay, FX Start, Feed / Cloud, Duck, Width, Mix, and the picture of the tail |
| SHAPE | Attack, Length, Early Level, Reverse / Low and High Decay, Low and High Cut / Blur, Tone, Stereo In, Low Mono / **Print** |
| GRAINS | Grain (size, scatter, pitch), Stutter (rate, repeats, gate), Skip (every, jump, edge), Age (wear, wow, noise, dropouts) |
| MOTION (same key again) | Drive (six types, tone, grip), Flanger, Chorus, Tremolo |
| CLOUD | The algorithmic reverb (Hall, Plate, Deep Pool, Shimmer, Vapor), beside the space or after it; FX Grow, the order of the effects, Sync; the tone and pitch of Feed |
| FILES | Your own impulse responses, see below |
| BENT | Circuit-bent memory: Shuffle, Flip, Bin Rot, Stick, Howl, Starve, Bins, and Bend, which switches it all in |

Every column is one Q-Link column, top to bottom. **POWER** off is your sound, bit for bit.

**PRINT** is different from the effects beside it: it writes a pattern (stutter, skip, gate, scatter, backwards, swell,
staircase) into the impulse itself. So every single hit carries its own pattern from the moment it is played, and hits that
overlap do not disturb each other.

**DRIVE GRIP** keeps the drive equally dirty all the way down the tail. At 0 the tail cleans up as it fades.

## Your own impulse responses

1. Make a folder called `Tailz IRs` at the top of the drive the plugin is on.
2. Put WAV or AIFF files in it: any sample rate, 16, 24 or 32 bit, mono or stereo, up to 20 seconds. Folders are fine.
3. On FILES, touch a file, then **LOAD AS SPACE A** or **B**.

**Or without a touch screen:** put the files in `Content/Banks` inside the plugin folder. On FILES, turn **Bank A** or **Bank B** to a file. Added files? Turn the knob back to None and it looks again. Updating the plugin replaces that folder, so keep a copy of your files.

Silence at the front is trimmed and the level is set for you. Decay, Morph and all the effects work on your files too. The
project remembers where a file is, not the file, so keep it on the drive; if it is gone, the plugin names it. MP3 and FLAC are
not read. Any sound works as an impulse, not only rooms: try a cymbal, a chord or a voice.

CAPTURE saves what it recorded in the same folder, as `Capture 001.wav` and so on. FILES then shows the folder with the new file picked.

**DELETE FILE** erases a file you do not want to keep:

1. Touch the file.
2. Press **DELETE FILE**. It asks.
3. Press it again within six seconds. The file is gone for good.

It only deletes sounds that lie directly in `Tailz IRs`, never folders or files anywhere else. Other projects that use the file will say
it is missing.

## Good to know

- The tail is never louder than the music that made it. Changing the space does not change the volume much.
- You can turn anything while it plays. A new space or decay is worked out in the background and faded in, which can take a moment
  on the MPC.
- Flush, Umbrella Rain, Dropped Marbles and a few others are events, not rooms. Decay stretches them by going round.
- Tailz adds no delay to your track.

## Where the spaces come from

- **51 recordings** from [Conner's IR Library](https://github.com/itsmusician/IR-Library), MIT licence, copyright 2022 Conner.
- **25 are our own**, computed by `tools/irs.py`, with no recording in them. The toilet, the shower, the sink and the flush are among these.

Every file is listed in [Content/IRs/CREDITS.txt](Content/IRs/CREDITS.txt). Keep that file with the plugin when you share it.

## Install

Copy the folder `GreasyCratez - VST - Tailz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must run
MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support).

On an **MPC Sample** it runs as a Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through its microSD card in SD Card Access mode. The six knobs there: Space, Decay, Mix; with
SHIFT: Grain, Feed, Cloud.

## Status

0.2.1. Tested on an MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-31; not tried on an MPC Sample. Also checked on a computer: engine
probe (exactness, every effect, feedback for a minute at full, freeze, timing, random settings), own files end to end in Linux,
host_sim, the validator for 32 and 64 bit, level and mix checks. On the PC it was built on it uses about 1.3 % of one core with
the default program and 6 % with everything on. An MPC is many times slower and its load has not been measured: long tails with
many effects may be heavy there.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`<sdk>/plugins/Tailz`). The panel is rendered with Blender
(`tools/render_plates.py`) and the spaces are made with `tools/irs.py`; both are checked in, so a normal build needs neither.


## Changes

- **0.2.1**: a `Banks` folder inside the plugin folder, with Bank A and Bank B knobs on FILES, so your files load without a touch screen. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- **0.2.0**: DELETE FILE on the FILES page. After a capture, FILES shows it. A preset pick sends the screen only the knobs that changed, once you stop on a preset. Saved projects do not change.
- **0.1.0**: first public release.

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

MIT for the code and our own spaces; the recordings keep their own licences, above. Fonts: Barlow Semi Condensed, Titillium Web,
Sedgwick Ave (SIL Open Font License, texts in `tools/fonts`).
