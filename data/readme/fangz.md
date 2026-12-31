# Fangz (GreasyCratez)

![Fangz](docs/screenshots/fangz.png)

A four-band distortion rack for the MPC, modelled on a four-band software distortion rack of the 2000s. Its own code, art and name.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Pages

| Page | What is there | Q-Link columns (top to bottom) |
|---|---|---|
| **FANGZ** | The whole panel: 8 memories, STORE, morph TIME, MIX, the display, crossover lines, master, tone, howl, stereo, four bands | one column per band: **Level, Character, Amount, Type**. Press F1 again: High Quality / Tone / Howl / Super Stereo switches |
| **GLOBAL** | Crossover screen, switches, band count | Tone Freq / Tone Shape / Howl Freq / Howl Amount · Phase / Rage / Punch / Mix · the 3 crossovers / Master · Intensity 1-4. Press F2 again: Bands |
| **BENT** | Circuit-bent extras | Drift / Cross Talk / Sag / Bit Rot · Loose Lead / Hiss / Diodes / Bend |

Intensity, Master, Tone, Howl and Phase are touch controls on FANGZ; their Q-Links are on GLOBAL. The morph TIME, Solo, the memories, STORE and the crossover lines are touch only on FANGZ (the crossovers have Q-Links on GLOBAL). The second Q-Link pages are not tried on an MPC.

## Playing it

- **Level** band volume. **Character** what the band's dynamics do (low: gate and spike; middle: level; high: squash). **Intensity** how hard they work.
- **Amount / Type** how much distortion and which of 13 curves. The small screen shows the curve.
- **Howl** a feedback voice that blooms while you play; set its pitch with Howl Freq.
- **1-8** glide every control to a stored sound over TIME. **STORE**, then a number, saves the current one (saved with the project).
- Tap a crossover line zone and drag sideways to move that split.
- **BENT** does nothing until BEND is up.

## MPC Sample (Knob FX)

Knobs: Rage (all four Amounts), Feedbk (howl amount), Mix. Shift: Tone, Howl Hz, Punch (all four Intensities).

## Install

Needs MPC OS 3.10.1 or later, with Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support.
Copy `GreasyCratez - VST - Fangz` into the `VST2 Plugins` folder of a drive. MPC Sample: firmware 1.4.0 or later,
MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support, installed through the microSD card in SD Card Access mode.

## Build

`python tools/build_all.py` (tests, three builds, skin, checks, zip). The plates are baked art: `python tools/paint.py`,
then `python tools/render.py` (Blender 5.x).

## CPU

On a busy PC: about 1.6 % of one core at Init, 1.9 % with everything on, 3 % for the worst program (timings swing widely), High Quality about 3 %. Not measured on an MPC.

## Changes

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
