# HelheimVastz

![HelheimVastz](docs/screenshots/helheimvastz.png)

Echoes as long as two seconds, woven into reverbs the size of worlds. An effect for Akai MPC standalones, by GreasyCratez.

Our own code, art and names.

## What makes this kind of effect different

| | An ordinary reverb | HelheimVastz |
|---|---|---|
| Length of each delay inside | 20 to 100 ms | up to 2 seconds, all sixteen of them |
| Echo or reverb | two effects | one: **Warp** goes from a clean echo to a reverb |
| Mixing of the delays | fixed | **Density** turns it from none to full |
| Start of the sound | at once | in the slow realms it climbs for up to several seconds |

## Controls (four vertical Q-Link columns)

| Column | Top to bottom |
|---|---|
| 1 | Mix, Width (0 = mono, below 0 the sides swap), Duck (the wet steps back while you play), Output |
| 2 | Delay (0 to 2 s or a note value), Warp, Sync (Free, Note, Dotted, Triplet), Clear (empties the delays) |
| 3 | Feedback, Density, Mod Rate, Mod Depth |
| 4 | High Cut, Low Cut, Realm, Hold (keeps the tail, lets nothing new in) |

Long notes at slow tempos that do not fit in 2 seconds play at half their length, so they stay in time.

## The nine realms

Measured with one hit, Delay 300 ms, Warp 75, Density 90, Feedback 70.

| Realm | Wiring | Loudest after | Gone (-60 dB) after |
|---|---|---|---|
| Midgard | 16 delays in one loop | at once | 6 s |
| Alfheim | 4 delays, far apart | at once | 8 s |
| Vanaheim | the same, High and Low Cut inside the loop | at once | 8 s |
| Nidavellir | two chains of 4, each feeding the other | 0.3 s | 13 s |
| Muspelheim | 4 allpasses in series | 0.3 s | 4 s |
| Asgard | 2 allpasses into 8 delays, cuts inside the loop | 0.25 s | 7 s |
| Niflheim | 8 allpasses in series | 0.75 s | 6 s |
| Jotunheim | 3 allpasses inside a loop | 0.4 s | 16 s |
| Helheim | 7 allpasses inside a loop | 0.75 s | 28 s |

Longer Delay and more Feedback make every one of these longer.

## Install

1. Copy the folder `GreasyCratez - VST - HelheimVastz` into a folder named `VST2 Plugins` on a drive of your MPC.
2. The MPC needs MPC OS 3.10.1 or later. Turn on Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support.
3. MPC Sample (firmware v1.4.0 or later): it runs as a Knob FX. MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support. Copy it to the microSD card in SD Card Access mode.
   Knobs: Delay, Feedback, Mix. With SHIFT: Warp, Density, Realm.

## Status

Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. About 6 MB of memory for the delays.

## Sources

- The laws for Warp, Density, modulation depth and the allpass feedback follow a description in the Faust libraries
  (David Braun, MIT licence). No code was copied.
- Nidavellir, Asgard, Helheim, Hold, Duck and the level guard are our own.
- Fonts: Montserrat and Titillium Web (OFL, licences in `tools/fonts`).

## Changes

- 0.1.1: first release.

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
