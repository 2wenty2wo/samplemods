# Atomz

![Atomz](docs/screenshots/atomz.png)

A granular delay and pitch pedal for Akai MPC standalone, by GreasyCratez: eight modes, live grains, reverse, time
stretch, pitch clouds and audio freeze.

Status: tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Pages
- **PEDAL**: the white box, and four Q-Link columns: Blend, Chop, Delay/Pitch, Param | Fdbk, Mode, Freeze, On |
  Tone, Fdbk Type, Quantize, Spread | Chop, Delay, Density and LFO divisions.
- **MORE**: Pan, Freeze Type, Trails, Level | Shape, Duck, Low Keep, Save.
- **BENT**: Bit Rot, Skip, Warp, Stick | Leak, Starve, Clock, Bend (the switch; down = stock).

## Modes
Delay: Dens (density), LFO (stretch), Rev (chance of reverse), Pitch (random jumps), Rnd (random times).
Pitch: Dtune (detune clouds), LFO (pitch sweep), Dens (density). CHOP up to noon is the grain length; past noon it is the
freeze threshold; full = loop. ON catches the last thing you played. The black PRESET button steps Live, 1, 2, 3, 4 and
moves the knobs with it; SAVE stores what you hear. Bypassed, Freeze does nothing.

## Install
MPC OS 3.10.1 or later. Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. Copy the
folder `GreasyCratez - VST - Atomz` into `VST2 Plugins` on a drive.

**MPC Sample** (firmware 1.4.0 or later): MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support, then install
through the microSD card in SD Card Access mode. It runs as Knob FX:

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Plain | Chop | Dly/Ptch | Param |
| Shift | Mode | Fdbk | Blend |

It loads as the Init sound: reverse delay, 417 ms, 132 ms grains, Param 40 (mostly reversed), Fdbk 40, Blend 45.

## Left out
Freeze is a latching tap, not a hold; no tap tempo (the divisions follow the MPC's tempo and start Off); no expert mode,
expression, CV, remote or MIDI control; the pitch modes' chance logic is our own. Full list: docs/ACCURACY.md.

## CPU
Under 3 % of one desktop core at the busiest setting; not measured on an MPC.

## Build
`python tools/build_all.py` in this folder (tests, skin, native + ARM, host_sim, zip). The 3D pages:
`python tools/stomp3d/bake.py` and `--page=more` (needs Blender).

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

MIT, see [LICENSE](LICENSE). Fonts: SIL Open Font License.
