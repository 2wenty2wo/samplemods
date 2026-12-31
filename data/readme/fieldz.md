# Fieldz 0.1.0 · GreasyCratez

![Fieldz](docs/screenshots/fieldz.png)

**Two feedback circuits you play by touch.** Put a finger on a golden field: up is low, down is high, and sliding
sideways changes what the circuit does. Your audio runs through the loop and pushes it around.

**Status:** tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Install

Copy `GreasyCratez - VST - Fieldz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later** and
External plugins switched on (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support).
On an **MPC Sample** (firmware v1.4.0 or later) it runs as Knob FX: MIDI Config → Dev Enhancements (Beta) → Custom
Plug-In Support, installed through its microSD card in SD Card Access mode.

## Pages

Q-Link columns run top to bottom.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| FIELD | Vol L, Gain L, Gain R, Vol R | Left X, Left Y, Right X, Right Y | Touch L, Touch R, Link, Hold | Volume, Input, Mix, Breath |
| PATCH | L In, L Mod, L Env, L Cross | R In, R Mod, R Env, R Cross | Drift, Tone, Width, Engage | Range, Clip, Input, Volume |
| BENT | Diode, Stuck, Leak, Swap | Flip, Sag, Jitter, Bend | | |

MPC Sample knobs: Gain L, Gain R, Mix; with Shift: Left Y, Right Y, Touch L.

## Playing it

* **The two fields** (FIELD page). Drag the ring on each half. **Y** is the patch point. **X** passes through six rings:
  low-pass, FM, AM, PWM, pitch following, high-pass (the right side runs the other way).
* **Touch L / R** is how firmly the plate is held. At 0 that side is silent. Above about three quarters it can sing with
  nothing coming in. **Hover:** Touch at 5 to 45 with Gain above about 70 gives a clean, theremin-like tone; more Touch
  is a closer hand and a higher note.
* **Gain** drives the loop, lifts its pitch and speeds its modulation. **Vol** is each side's level, and what it sends to the other side.
* **The eight plates:** AUDIO IN (your sound enters), BEND (the other side bends the pitch), DUCK (loud hits push the loop
  shut and it swells back), CROSS (the other side feeds in). The small plates on FIELD are the same switches.
* **Link** couples the two sides, most where the fields overlap. **Hold** lets the input go and keeps the loop ringing.
  **Breath** (PUFF) throws a burst of feedback that fades.
* The output never passes -1 dBFS. With Touch at about three quarters or less the field stays under the level of what
  you feed in. The Sing programs hold the plates harder or hover: they sound with little or nothing coming in, by design.

## Programs

40: Init, Field, Rings, Play, Link, Sing, Dry Field and Bent groups.

## Not there

The jacks are pictures. No pressure or multi-finger touch: one point per screen.

## Build

`python tools/build_all.py` (needs the MPC Plugin SDK; Pillow and numpy). The 3D pages are baked with
`python tools/stomp3d/bake.py` and `--page=patch` (Blender); the results are kept in `tools/chassis*/`.

## Changes

- 0.1.0: two feedback circuits, three pages, 40 programs.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts under the SIL Open Font License, in `tools/fonts/`.
