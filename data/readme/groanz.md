# GreasyCratez Groanz 0.1.1

![Groanz](docs/screenshots/groanz.png)

A one-voice drone box for the MPC: an **equation oscillator** and white noise into a low-pass that screams, then a
delay with Reverse and Grit, then a reverb that freezes.

**Status: 0.1.1, tested on an MPC Key 61.** The CPU load on the MPC has not been measured.

**Width** (on SPACE) spreads the second oscillator and the reverb; at 0 it is mono. A high-pass at 28 Hz sits on the
source, so very slow patterns do not fill the output with sound nobody can hear. With Hold off, the engine rests once
the keys are up and every tail has died; the next key carries the pattern on from there.

## Playing it

1. It is silent until the first key or pad.
2. **Hold** (on by default) keeps the drone going after you let go. The next key moves it.
3. **STOP** (every page) or all-notes-off ends it, frozen tail included.
4. Turn **A0, A1, A2**: they change the equation itself and jump in hard steps.
5. **Rate** moves pitch and speed together.
6. **Cut** and **Rez** shape it; Rez at full makes the filter sing on its own.

Options on **MOVE**: Keytrack (off by default; on: a key sets Sample Rate, C3 = note 60 = the knob, limited to
100 Hz to 44.1 kHz), Restart (the pattern starts over on each key), **Pads EQ** (notes 36 to 51, pad bank A from
A01, pick equations 1 to 16 and start the drone; they do not transpose). Velocity sets level, the mod wheel opens
Cut, the sustain pedal holds when Hold is off.

## Pages

| Page | Q-Link columns (top to bottom) |
|---|---|
| GROAN | A0, A1, A2, Rate / Cut, Rez, Mod, LFO rate / Equation, Echo mix, Reverb, Freeze |
| SPACE | Delay time, Sync, Feedback, Mix / Reverse, Grit, LFO-Time / Decay, Reverb, Freeze / Level, Osc, Noise, Width |
| MOVE | LFO Wave, Rate, Sync, To Cut / Wander, Speed, Seed, A Slew / Hold, Keytrack, Restart, Pads EQ / Velocity, Wheel, Fade In, Fade Out |

GROAN also has Back, Next and Stop keys and the equation's name. Osc, Noise and Level are on SPACE. The stone head
is the live picture: lamps 1 2 4 8 show the equation number in binary (16 = all dark), its eyes follow the LFO and
turn cold white on Freeze, and the ember in its mouth grows with Cut.

## The 16 equations (tame to wild)

Twin Saw, Hollow Organ, Pulse Sweep, Fold Bell, Two Clocks, Ladder, Old Tune, Plucks, Thump, Cross Beat, Box Kit,
Lattice, Weave, Square Law, Runaway, Static.

35 built-in programs.

## Not Bytez

**Bytez** is a polyphonic, musical equation synth with a composer, layers and a mod matrix. **Groanz** is the
opposite: **one voice**, no composer, no layers, no polyphony, no mod matrix. It is for turning knobs on a drone.
Its 16 equations are its own, not Bytez's.

## Install

1. Copy the folder `GreasyCratez - VST - Groanz` into `VST2 Plugins` at the top of an MPC drive.
2. Needs **MPC OS 3.10.1 or later** with **Preferences → Enhancements (Beta) → Enable Enhancements and External
   Plugin Support** on.
3. It is an instrument: it does **not** run on the MPC Sample.

## Not in this version

No external audio input, CV or gate, MPE, desktop layout or Knob FX. CPU was measured on a PC only (about 0.5 % of one
core, up to 0.8 % with everything on); the load on the MPC has not been measured.

## Build and test

```
python tools/build_all.py          (--bake paints and renders the panel again with Blender)
python tests/test.py               engine measurements
python tools/level.py              equation and program levels (K-weighted)
python tools/measure.py            level, peak, energy under 30 Hz per program
```

Licence: MIT. All code, art, equations and program names are our own. Font: Titillium Web on the MPC; the panel
capitals are our own 5 x 7 squares (`tools/font5x7.py`); other print is Barlow Semi Condensed and Titillium Web
(SIL Open Font License, `tools/kit/fonts/`).

## Changes

- 0.1.1: switch Pads EQ off and the equation from before the pads comes back. Before, the last pad's sound stayed.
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

MIT (see [LICENSE](LICENSE)). Copyright (c) 2026 GreasyCratez.
