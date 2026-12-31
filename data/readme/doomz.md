# Doomz 0.1.1 · GreasyCratez

![Doomz](docs/screenshots/doomz.png)

A valve-head preamp, power stage and speaker cabinets in a stereo effect, for drums, 808s, bass, keys and samples. It goes
from a huge clean to a sagging doom wall. For Akai MPC standalone hardware, by GreasyCratez.

**Status:** 0.1.1, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.
CPU load on the MPC has not been measured.

## Controls

| Column | Knob | What it does |
|---|---|---|
| Gain | Brite | The bright channel. Zero is silent. At low settings it has extra top |
| | Normal | The darker, thicker channel. Both channels can run together |
| | Front Drive | Drive of the Front stage |
| | Front | Off, Boost or Fuzz before the amp |
| Tone | Bass, Midrange, Treble | The tone stack. The three affect each other, as on an amp |
| | Presence | Top of the power stage |
| Amp | Master | How hard the power stage works |
| | Sag | The supply gives way under loud notes, then comes back |
| | Cab | Off, 4x12, 8x10 or Open |
| | Gate | Closes on hiss. Off at zero |
| Shape | Tight | Cuts lows before the gain |
| | Low Keep | Keeps the deep low end clean and full, for 808s and bass |
| | Blend | Dry to driven |
| | Engage | Same as the footswitch. Off = your input, untouched |

Level (top right) is the output trim. The picture shows the cabinet and the tone curve with the tone knobs at noon;
it follows Cab only, not the knobs.

**BENT** page: turn on BEND first. Starve (low supply), Float (bias spits), Leak (bias drifts), Howl (parasitic squeal),
Cross (channels fight), Tear (torn cone), Tube (Fresh, Tired, Dead).

28 programs, 4 of them bent. Start with **Init**, **Doom Wall**, **808 Weight**, **Drum Bus Grit** and **Electric Piano**.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Normal | Front Drive |
| 2 | Brite | Midrange |
| 3 | Bass | Treble |

On the MPC Sample these six knobs are the whole plugin. It plays program 0, **Init**: Master 5, 4x12 cab, Boost at 2,
Low Keep 50 %. There is no Cab, Master or program choice there.

## Installation

Copy **GreasyCratez - VST - Doomz** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or newer. Under Preferences →
Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart. Load as an insert.

MPC Sample: Knob FX on firmware 1.4.0 or newer. Copy via microSD in SD Card Access mode and enable MIDI Config → Dev
Enhancements (Beta) → Custom Plug-In Support.

## CPU

About 2 % of one PC core at Init, 3 % with everything on, up to 3.8 % in the heaviest program. Not measured on an MPC,
whose cores are several times
slower.

No MIDI: effects get none on the MPC.

## Build

`python tools/build_all.py` from this folder in the GreasyCratez SDK checkout.

## Changes

- 0.1.1: uses less processor time. The controls and programs are unchanged.
- 0.1.0: first release.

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

MIT, see [LICENSE](LICENSE). Fonts under the SIL Open Font License (`tools/fonts/`).
