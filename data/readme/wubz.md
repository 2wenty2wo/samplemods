# Wubz

![Wubz](docs/screenshots/wubz.png)

Wubz is a modulated filter insert effect for standalone Akai MPCs, in the style of an LFO-swept filter pedal: a
four-pole resonant low pass that an LFO opens and closes for you, like an envelope filter that does not need you to
play hard. Pick a triangle, rising saw or falling saw sweep, set its speed with RATE, tap it in or lock it to the MPC's
tempo, set how wide and where it sweeps with RANGE, and BLEND it with the dry sound. Bass wobbles, synth-style filter
sweeps, stepped and drifting sweeps on drums and samples.

![Wubz, PEDAL page](docs/skin-preview/Wubz%20-%20PEDAL%20(clean).png)

Not affiliated with or endorsed by the makers of the original hardware.

**Status:** 0.1.1 (2027-01-01): the pedal and deck lie on a butcher-block desk (skin only). 0.1.0 (2026-12-14): first public release. DSP tests pass, level and wet checks pass, built and tested
offline on a PC and tested on an MPC Key 61 (MPC OS 3.10.1.12) on 2026-12-14.

## Requirements

* An MPC with MPC OS 3.10.1 or later.
* On the MPC, set **Preferences > Enhancements (Beta) > Enable Enhancements** and **External Plugin Support**.

## Install

1. Copy the folder `GreasyCratez - VST - Wubz` into the folder `VST2 Plugins` at the root of an MPC drive.
2. Restart the MPC.
3. Add Wubz as an insert effect: **External VST Plugins > GreasyCratez > Wubz**.

To remove Wubz, delete the folder.

## MPC Sample (Knob FX)

Wubz also runs on the MPC Sample as a Knob FX. You need firmware 1.4.0 or later. Set **MIDI Config > Dev
Enhancements (Beta) > Custom Plug-In Support**. Install Wubz through the microSD card in SD Card Access mode. The
MPC Sample shows no plugin pages. The other controls keep the values of the loaded program.

| Knob | Without Shift | With Shift |
|---|---|---|
| 1 | Rate | Resonance |
| 2 | Range | Shape |
| 3 | Blend | Drive |

## The controls

The pedal's own controls:

| Control | What it does |
|---|---|
| Vol | Output volume, -30 .. +6 dB |
| Blend | Dry .. filtered |
| Resonance | The filter's peak. Like on the pedal, more resonance thins the low end |
| Rate | LFO speed, 0.05 .. 12 Hz |
| Range | Where the sweep goes. 50 % (12 o'clock) is the widest sweep, about 80 Hz .. 8 kHz. Below 50 the sweep narrows and drops (LO); above 50 it narrows and climbs (HI) |
| Exp Mode | What the expression pedal moves: Range, Rate, or Filter (the pedal sets the cutoff directly, like a wah; the LFO stops) |
| Tap Div | The note value of the tapped tempo: 1/4, dotted 1/8, eighth-note triplet |
| Shape | Triangle, rising saw, falling saw |
| Tap | Tap twice or more to set the tempo. Turning Rate takes over again |
| Engage | The bypass footswitch. Off = the input untouched |

Ours (the outboard deck):

| Control | What it does |
|---|---|
| Exp | The expression pedal, as a knob: heel 0 .. toe 100. Put it on a Q-Link and rock it |
| Exp In | Is a pedal plugged in? Off = Exp Mode does nothing, as on the pedal with an empty jack |
| Sync | Free (Rate or Tap) or MPC: one sweep per (quarter note x Tap Div) at the MPC's tempo, locked to the song position while the MPC plays |
| Drive | Pushes the filter harder, from clean to gritty |
| Width | Runs the right channel's sweep up to half a cycle ahead of the left |

Wubz has a level matcher the pedal does not have: a low pass is quieter than what goes in, so Wubz slowly lifts the
filtered sound back towards the dry level (less with high resonance). It is never louder than the input on average.

## Pages and Q-Links

**PEDAL**: the pedal and a control deck beside it. Q-Link columns, top to bottom: Vol, Blend, Resonance, Rate |
Range, Exp Mode, Tap Div, Shape | Exp, Drive, Width, Sync | Exp In, Tap, Engage. **BENT**: the circuit bends.

## What works, what does not

* Works (tested offline): the 24 dB/oct ladder and its resonance, all three shapes, Rate, Tap and Tap Div, MPC sync,
  the three Exp modes, Blend, Vol, Drive, Width, bypass (exact), every bend, 24 programs.
* The yellow LED on the pedal follows the filter; on the MPC it cannot (an effect cannot move its own skin).
* Tap timing is measured per audio block (about 1-10 ms), fine for tapping by hand.

## CPU

About 360x real time on the build PC (stereo, 48 kHz, bends on). The MPC is much slower; the filter is updated every
4 samples to keep it light. Not measured on an MPC yet.

## BENT

The board after a circuit bender got to it. All bends do nothing while **Bend** is off.

| Bend | What it does |
|---|---|
| Step | The sweep moves in steps (a stepped filter) |
| Drift | The LFO's speed and centre wander |
| Scream | The resonance goes past the edge: the filter sings on its own. "Bent: Screaming Ladder" self-oscillates on purpose and can be louder than its input |
| Kick | Hits push the sweep open |
| Warp | The sweep runs up into audio rate: an FM growl |
| Starve | A starved supply: early clipping, and soft playing sputters |
| Poles | Stock (4-pole low pass), 2-Pole (12 dB low pass), Band (band pass) |

## Programs

Init, Hi Res Sweep, Bass Wobble, Falling Saw, Rising Saw, Subtle Phase, Quarter Wub, Dotted Eighth, Triplet Throb
(these three follow the MPC's tempo), Low Rumble, High Chirp, Slow Breath, Fast Throb, Driven Growl, Stereo Swirl,
Foot Wah, Heel Slows It, and seven Bent programs.

## Look

The pedal as a 3D object, after the real one: a white box with a raspberry face, cream knobs, three mini toggles and
two footswitches, with WUBZ in lime-green graffiti around a record-eyeball and the Greasy.wtf mark at the foot.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT, Copyright (c) 2026 GreasyCratez. Fonts: OFL (`tools/fonts/`). All DSP is original; the original pedal's manual
was used as a reference only. Requested on the GreasyCratez Discord.

## Changes

* **0.1.1** (2027-01-01): the pedal page lies on a butcher-block desk; the sound is unchanged.
* **0.1.0** (2026-12-14): first public release.
