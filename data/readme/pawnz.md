# Pawnz

![Pawnz](docs/screenshots/pawnz.png)

A pawn shop shelf for Akai MPC, by GreasyCratez. Pick one of forty-eight old gadgets and your track plays through it: a flip
phone, a tube radio, a toy robot, a boombox, the subs of the car in the next lane. Then put it under a pillow, hold an old
microphone to it and stand it in a stairwell. Effect, stereo in / out.

## Start here

- **Tap a gadget** on the shelf. The SHELF key again shows the next shelf: phones and radios, toys and tape, speakers.
- **VOLUME** is how hard the gadget is driven. It gets rougher, not louder. **WEAR** goes from new (0) to 200 % worn.
- **SIGNAL** is how the sound gets there: landline, cell call, web call, AM, shortwave, FM, walkie, toy chip, low MP3,
  Bluetooth. **As Sold** gives every gadget what belongs to it. **DAMAGE** makes it worse.
- **COVER** is what it is under or in, **MIC** is what listens to it and from where, **ROOM** is where it stands.
- **KEEP LOWS** leaves the low end of your track alone, for beats.
- 78 programs, by mood: calls, radios, toys, screens, places, broken lines, beats, surfing, bent.

## The pages

| Page | What is on it |
|---|---|
| SHELF (three shelves) | Sixteen gadgets each, over the same sixteen knobs: Gadget, Volume, Wear, Mix / Signal, Damage, Noise, Level / Cover, Amount, Mic, Distance / Room, Room Amount, Keep Lows, Output |
| GUTS | Dropouts, Tuning (off the station), Low and High Cut, Rate, Bits, Flat Battery, Rattle, Torn Cone, Noise Tone, and whether the noise plays with the music or always |
| PLACE | Cover Size and Tone, Mic Angle and Drive, Room Size, Length, Delay, Tone and Width, and Move (somebody is carrying it) |
| SURF | Switches between up to four gadgets in time with the song, from sixteenths to four bars, in six orders, with a burst of static and a chance to skip. Also Squash, Low, High, Width, and one or two speakers |
| FILES | Your own impulse responses, see below |
| BENT | A circuit-bent door intercom: Motorboat, Water, Stuck, Crossed, Howl, Ringer, Ring Tone, and Bend, which switches it all in |

Every column is one Q-Link column, top to bottom. **NEXT** steps to the next gadget (or the next of the four while surfing).
**ON** is a bypass: off is your sound, bit for bit.

## Your own impulse responses

Make a folder called `Pawnz IRs` at the top of the drive the plugin is on and put WAV files in it (any sample rate; 16, 24 or
32 bit; mono or stereo; folders are fine). On FILES, touch one, then LOAD it as a gadget (up to 0.2 s), a cover (1 s) or a room
(1.6 s). They become "Your Gadget", "Your Cover" and "Your Room". The project remembers where the files are, not the files, so
keep them on the drive. AIFF, MP3 and FLAC are not read.

**Or without a touch screen:** put the WAV files in `Content/Banks` inside the plugin folder. On FILES, turn **Bank Gadget**,
**Bank Cover** or **Bank Room** (the first Q-Link column) to a file, and it loads at once. Added files? Turn the knob back to
None and it looks again. Updating the plugin replaces that folder, so keep a copy of your files.

To make one: play a single click or a sweep through the thing, record it, and trim (or deconvolve) it to a WAV.

## Good to know

- Every gadget is kept at the loudness of what comes in, so Mix and Gadget do not change the volume much. Very dull ones
  (Next Car Subs) are still quiet on sounds without bass.
- A few programs swell for a moment by design: cut-out lines (Pairing Failed, You're Breaking Up) and the ringer
  (Bent: Somebody Get That), which can be louder than very quiet music.
- Mix below 100 % blends without delay, except for calls: their codec is late by a few hundredths of a second, as on a real call.

## Where the sounds come from

- **40 of the 90 impulse responses are real recordings** from "Conner's Impulse Response Library" (MIT licence, copyright 2022
  Conner; the notice is in [Content/IR-LICENSE.txt](Content/IR-LICENSE.txt)). Thirteen gadgets use them: Smartphone, Tiny
  Keyboard, T-Shirt Amp, Cassette Recorder, Gramophone, Noise Machine, Thin Laptop, Car Front, Car Rear, Stage Wedge, Practice
  Amp, Bass Combo, Next Car Subs. The rest are covers and rooms.
- **The other fifty are our own models**, built from resonances, a roll-off and a housing. They are types of gadget; no product
  was measured and none is copied.
- Breakup, static, dropouts, codecs and the bends are our own code. An impulse response cannot hold them.

## Install

Copy the folder `GreasyCratez - VST - Pawnz` into a `VST2 Plugins` folder at the top of an MPC drive. The MPC must run
MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and External
Plugin Support).

On an **MPC Sample** it runs as a Knob FX (firmware 1.4.0 or later; MIDI Config → Dev Enhancements (Beta), then Custom
Plug-In Support), installed through its microSD card in SD Card Access mode. The six knobs there: Gadget, Volume, Mix; with
SHIFT: Cover, Room, Damage.

## Status

0.1.1. Tested on the MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample. Also checked on a computer: engine probe
(exactness, every gadget, place, line and noise, changes while playing, random settings), own files end to end, host_sim,
the validator for 32 and 64 bit, level and mix checks. On the PC it was built on it uses about 0.8 % of one core with the
default program, 2.6 % in the Arena and 5 % with everything on; an MPC is many times slower and has not been measured.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`<sdk>/plugins/Pawnz`). The pictures of the shelves and the counter are
rendered with Blender (`tools/render_shelf.py`, `tools/render_plates.py`) and checked in, so a normal build does not need it.

## Changes

- **0.1.1**: a `Banks` folder inside the plugin folder, with Bank Gadget, Bank Cover and Bank Room knobs on FILES, so your
  files load without a touch screen. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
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

MIT, and MIT for the recorded impulse responses (their own notice, above). Fonts: Barlow Semi Condensed, Titillium Web,
Silkscreen, Sedgwick Ave (SIL Open Font License, texts in `tools/fonts`).
