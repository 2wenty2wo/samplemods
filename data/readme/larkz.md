# Larkz

![Larkz](docs/screenshots/larkz.png)

A **studio multi-algorithm reverb with its desk remote** for Akai MPC standalones, by GreasyCratez: drawn as a 3D cream remote with red
display characters and six faders on a wood desk, beside a cream deck of knobs.

Modelled on the published features of a studio reverb of the 1980s and its remote. It is independent work, not made or endorsed by its maker.
No recording, impulse response, measurement or code of a real unit was used. The code, artwork and program names are ours.

## Algorithms

- **Hall**, **Plate**, **Room**: eight delay lines that drift gently.
- **Random Hall**: the lines wander at random.
- **Wild Space**: long lines that jump between random delays (crossfaded, no pitch bends).
- **Effects**: widely spaced echoes, little smearing. **Ambience**: short, mostly early sound.
- **Cascade**: a plate (6 s at most) into a random hall. *Cascade Time* sets the hall against the Reverb Time, *Cascade Blend* which one you hear.

## Pages (Q-Links are columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| REVERB | Reverb Time, Size, Shape, Spread | Bass Mult, Crossover, Treble Decay, HF Cutoff | Predelay, Diffusion, Mix, Algorithm | Decay Keys, Pre-Echoes, Hold, Mute |
| ECHOES | Echo L Level, Time, Echo R Level, Time | Spin, Wander, Cascade Time, Blend | Width, Wet Level, Low Cut, Algorithm | Decay Keys, Pre-Echoes, Hold, Mute |

## The remote

- **Teal keys** choose which six settings the faders hold (MAIN / TONE, and ECHO / MOVE on page 2). The red strip names them.
- **Eight cream keys** choose the algorithm. **Number keys** multiply the reverb time (x 0.3 to x 4).
- **Mustard keys** add a pattern of early repeats: Off, Stage, Back Wall, Slap, Late, Wide.
- **HOLD** keeps the tail going and shuts the input. **MUTE** shuts the input and lets the tail die.
- The level meter is a printed picture and stays dark.

**Shape** and **Spread** set how the reverb begins: Shape 0 % is all at once; higher spreads the start over Spread milliseconds and lets it
swell, then hold, and at the top turns it backwards. **Size** is the master: it scales the reverb time and the spread (the read-outs show
the result). For a send, set Mix to 100 %.

34 programs, level-matched.

## Install

Copy `GreasyCratez - VST - Larkz` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or later** and
Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Turn | Time | Size | Mix |
| SHIFT + turn | Predelay | HF Cutoff | Algorithm |

## State (0.2.0)

- Tested on the MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample.
- Tests: decay time at 1 kHz within limits for every algorithm, onset follows Shape and Spread, Size scales the time, Hold keeps the tail for
  30 s, no click on an algorithm jump, Mix 0 % is the dry signal, 44.1 to 192 kHz.
- Some ringing remains in very long tails (13 to 14 dB peak over the local spectrum at 20 s; plain noise measures about 10).
- CPU: about 2 % of one core of a PC, Cascade about 3 %. Not measured on an MPC.
- A change of algorithm fades the reverb out for about a tenth of a second and starts the new one empty.
- No tempo sync for Predelay.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Larkz`).

## Changes

- 0.2.0: first release.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
