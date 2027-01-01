# Nocturnez

![Nocturnez](docs/screenshots/nocturnez.png)

A midnight-blue reverb pedal whose room runs like a tape. Turn SIZE / PITCH and the space grows or shrinks, and everything that
still rings in it slides in pitch with it. Eight steps can turn it for you. For standalone Akai MPCs, and as Knob FX on the MPC
Sample. An independent design with our own code and artwork; not made or endorsed by any hardware maker.

Status: 0.2.2, tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load has been measured on a PC only.

## Install

Copy the folder `GreasyCratez - VST - Nocturnez/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or
later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).

**MPC Sample:** Nocturnez runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In
Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls on the pedal

Everything on the blue face works by touch. A white key steps to the next light.

| Control | What it does |
|---|---|
| SPEED / DEPTH | The modulation: 0.06 to 12 Hz, and how much. With SHAPE at env, SPEED is how sensitive it is and DEPTH turns either way from noon |
| TARGET | What moves: verb (the delays inside), pitch (the whole room's clock), filter (High Cut) |
| SHAPE | Triangle, square, ramp, saw, random steps, or the loudness of what you play (env) |
| LENGTH | How long the tail lasts: 0.6 s to 20 s at 88, then up to 90 s |
| TEXTURE | sparse: single echoes that slowly thicken. dense: a full room at once. diffuse: a soft swell without an edge |
| SIZE / PITCH | Left: small room, tuned up. Right: large, dark room, tuned down. Smooth: 15 semitones each way. half step and scale: one octave each way |
| QUANTIZE | smooth, half steps, or the notes of SCALE |
| LOW CUT / HIGH CUT | 20 Hz to 1 kHz; 16 kHz down to 350 Hz (140 Hz as a low pass) |
| FILTER | regen: High Cut sits in the loop, the tail gets darker as it fades. low pass: a resonant filter after the reverb |
| INTERVAL / SHIMMER | A shifted copy: 2nd, 4th, 5th, octave, up or down, or a small detune in the middle |
| SHIMMER key | input: shifted once. regen: shifted again on every lap |
| GLIMMER | Off (no light), high or low: fresh harmonics from what you play |
| DRIVE | Off (no light), pre or post: distortion before or after the reverb |
| REVERB / DRY | Two separate levels. Both are at full level at noon |
| 1 to 8 | Tap to put a step in or out. Amber: in, while it runs. Red: sounds now |
| ON, FAVORITE, INFINITE | On; the saved sound; hold the tail for ever |
| "sequence step", "sequence tap" | Next step; tap the tempo |
| "hold (morph)", "hold (sequence)" | Hold it to go to the second sound; starts and stops the steps |

## More pages

| Control | What it does |
|---|---|
| Resonance | The peak of the low pass |
| Pre-Delay | 0 to 800 ms |
| Glim Gain, Drive Gain | How much of each |
| Inf Input | On: what you play joins the held sound. Off: it stays outside |
| Width, Duck | 0 mono to 150 wide; the reverb steps back while you play |
| Trails | On: the tail rings on when you switch off |
| Save Fav | Stores the sound you hear for FAVORITE. It is kept with the project; programs never touch it |
| Step 1 to 8 | Where each step puts SIZE / PITCH. QUANTIZE applies to them too |
| Rate, Step Time, Glide | Note value of the MPC's tempo, or Free with its own time; how slowly it slides from step to step |
| Morph, Morph Time | By hand, or by HOLD (Morph Key) in that time. HOLD lights up while you touch it, and the moon shows how far the morph has moved |
| Length to Dry on MORPH | How far each of nine knobs moves |

**BENT** page (nothing does anything until BEND is up): **Wow** (drift), **Slip** (the reel drags and catches up), **Crush** (few
steps), **Leak** (growls along), **Ice** (a piece sticks and repeats), **Owl** (calls back in two notes), **Clock** STOCK / THIRD /
SIXTH (slower, darker, longer), **BEND**.

## Pages and Q-Links (columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Length, Size / Pitch, Shimmer, Reverb | High Cut, Interval, Speed, Depth | | |
| SOUND | Length, Texture, Size / Pitch, Quantize | Shimmer, Interval, Shimmer At, Glimmer | Speed, Target, Depth, Shape | High Cut, Filter, Resonance, Low Cut |
| DEEP | Reverb, Dry, Width, Duck | Pre-Delay, Drive, Drive Gain, Glim Gain | On, Favorite, Infinite, Inf Input | Level, Trails |
| SEQ | Step 1 to 4 | Step 5 to 8 | Rate, Step Time, Glide, Scale | Run |
| MORPH | Morph, Morph Time, Length, Size | Shimmer, Reverb, Dry, High Cut | Low Cut, Speed, Depth, Morph Key | |
| BENT | Wow, Slip, Crush, Leak | Ice, Owl, Clock, Bend | | |

Controls that are only on the pedal's face have their Q-Link on SOUND, DEEP or SEQ. Tap, Step, Save Fav and the on/off of each step are touch only.

## Programs

Init, Lamplight Pad, Tiled Kitchen, Slow Bloom, Melting Piano, Held Chord Steps, Octave Rain, Dark Regen, Almost Backwards,
Loose Marbles, Fifth Nave, Drunk Elevator, Night Bus Window, Blown Cone Hall, Deep Stairs, Sinking Notes, Bent: Worn Reel,
Bent: Owl In The Attic, Bent: Half Asleep, Bent: Missing Stair.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Length | Size / Pitch | Reverb |
| Shift | Shimmer | High Cut | Texture |

Everything else stays as in **Init**: Dense, smooth, dry at full level, a little slow movement, no steps.

## CPU and memory

Measured on a Windows PC, not on an MPC: 1.2 % of one core at 48 kHz for the heaviest program (Tiled Kitchen; up to 2 % on a busy PC), 2 % with everything on. The delay lines take 2.4 MB in one block, made when the plugin loads. Skin
pictures: 68 MB unpacked.

## Not implemented / our reading

- The delay times, decay law and filters are our own design. They have not been compared with any hardware unit.
- The steps' notes are set with knobs on SEQ, not by turning SIZE / PITCH while a step key is held.
- While FAVORITE is lit the knobs on the screen show the panel, not the favourite.
- No expression pedal, MIDI or USB: the MPC's automation and programs do that.
- At the largest size the shortest LENGTH settings cannot be reached: one trip through the room already takes longer.

## Tests

`python tools/build_all.py` builds and tests everything (about twenty minutes).

## Changes

- **0.2.2** HOLD on the MORPH page and "hold (morph)" on the pedal are now touch strips that spring back, so the morph goes on for as long as you hold.
- **0.2.1** The momentary keys (HOLD on the MORPH page, "hold (morph)" on the pedal, Tap, Step, Save) now stay down for as long as you press, so the morph and the moon can travel. Picking a program reports only the knobs that moved.
  The sound and saved projects are unchanged.
- **0.2.0** (2026-12-29) MORPH page: HOLD lights up and says HOLDING while you touch it, and the moon now follows the
  morph itself, by knob or by HOLD. The step lights are right as soon as a project loads. The sound and saved projects are unchanged.
- **0.1.0** (2026-12-28) First public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Font licences are in `tools/fonts/`.
