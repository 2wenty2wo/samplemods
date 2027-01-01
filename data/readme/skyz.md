# Skyz

![Skyz](docs/screenshots/skyz.png)

A sky-blue reverb pedal: plate, room and spring, a shimmer that climbs inside the tail, a tank that sways, and a favourite
under your left foot. For standalone Akai MPCs, and as Knob FX on the MPC Sample. An independent take with our own code; not made or endorsed by any hardware maker.

0.1.0 tested on MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-27.

![Skyz](docs/skin-preview/Skyz%20-%20PEDAL%20%28clean%29.png)

## Install

Copy the folder `GreasyCratez - VST - Skyz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or
later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin
Support).

**MPC Sample:** Skyz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In
Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

The **pedal**:

| Control | What it does |
|---|---|
| DECAY | How long the tail lasts: 0.4 s to 20 s at 88, then up to a minute at 100. In the room it is also the size, from a bedroom to an arena |
| PRE-DELAY | The gap before the reverb: 0 to 120 ms over the first half, to 500 ms at the end. Shows the note while SYNC is on |
| LOW / HIGH | How long the lows and the highs last inside the tail. 0 = damped, 100 = not damped |
| SHIMMER | Shifted sound fed back into the tank. Plate: an octave up, again and again. Room: an octave and a fifth. Spring: an octave down with a pulse that gets faster past the middle |
| MIX | Dry at 0, only reverb at 100, half and half at 80 (3 o'clock) |
| VERB | Plate, Room, Spring |
| MOD | Off, Light (the tank sways), Deep (it sways more, and so does what goes in) |
| FAV (footswitch) | Recalls the saved favourite; the LED is lit. The knobs do not move. Turn a control and that one takes over |
| ON (footswitch) | Engage. Off = your signal, untouched |

**Our additions** on the deck and on MORE:

| Control | What it does |
|---|---|
| Swell | The reverb fades in behind each note |
| Duck | The reverb steps back while you play, up to 26 dB |
| Low Keep | Lows below this note stay dry and never enter the reverb, 40 to 400 Hz. For kicks and 808s |
| Voice | Which shift the shimmer uses: Auto (by VERB), Oct Up, Oct+5th, Fifth, Oct Down |
| Hold | The tail rings for ever. What you play over it stays dry |
| Save Fav | Stores the sound you hear as the favourite. It is kept with the project; programs never touch it. Out of the box: a huge plate shimmer |
| Width | 0 = mono, 100 = as built, 150 = wider |
| Level | +-12 dB while the pedal is on |
| Sync | Pre-Delay as a note value of the MPC's tempo, 1/64 to 1/4 with triplets and dotted notes |
| Trails | On: the tail rings on when you switch off |

The small sky follows the sound: the light on the horizon is DECAY, the clouds are VERB, the stars are SHIMMER.

**BENT** page (nothing does anything until BEND is up): **Gravity** (what comes back falls in pitch), **Weather** (gusts),
**Leak** (the tank distorts and sings), **Ice** (grains stick and repeat), **Rust** (every hit rattles), **Swarm** (the tail
beats like wings), **Clock** DAY / DUSK / NIGHT (longer and darker), **BEND**.

## Pages and Q-Links (Key 61, columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Decay, Mix, Shimmer, Pre-Delay | Low, High, Verb, Mod | Swell, Duck, Low Keep, Voice | Hold, Fav, Engage |
| MORE | Width, Level, Sync, Trails | | | |
| BENT | Gravity, Weather, Leak, Ice | Rust, Swarm, Clock, Bend | | |

Save Fav is a tap on the screen only, so no knob and no automation can overwrite a favourite.

## Programs

Init, Climbing Light, Choir In The Plate, Under The Pier, Tailgate Spring, Pad Cathedral, Seasick Attic, Kitchen Table,
Balcony Seats, Drum Room, Snare Plate, 808 Safe Space, Vocal Plate, Dub Spring, Lo-Fi Sky, Slow Sunrise,
Bent: Falling Swallow, Bent: Storm Front, Bent: Frost On Rust, Bent: Night Swarm.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Decay | Shimmer | Mix |
| Shift | Verb (Plate, Room, Spring across the turn) | Mod (Off, Light, Deep) | High |

Everything else stays as in **Init**: Plate, Decay 2.96 s, Pre-Delay 15 ms, Low 70, High 65, no shimmer, Mix 45, Mod Light,
Voice Auto, Width 100 %, no Swell, Duck, Low Keep or Sync, Trails on, engaged.

## CPU and memory

Measured on a Windows PC, not on an MPC: 1.5 % of one core at 44.1 kHz for the heaviest program. The delay lines take 4.1 MB
in one block, made when the plugin loads. Skin pictures: 44 MB unpacked.

## Not implemented / our reading

- The decay times, delay times and algorithm are our own design.
- It has not been compared with a real unit, by ear or by measurement.
- The real pedal saves its favourite by holding the footswitch; here it is the Save Fav key.
- No expression pedal, no MIDI presets, no USB: the MPC's automation and programs do that.
- While FAV is lit the knobs on the screen show the panel, not the favourite (as on the pedal).

## Tests

`python tools/build_all.py` builds and tests everything (about ten minutes).

## Changes

- **0.1.0** (2026-12-27) First public release.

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
