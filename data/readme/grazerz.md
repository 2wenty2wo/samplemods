# Grazerz

![Grazerz](docs/screenshots/grazerz.png)

A granular sample-slice repeater for Akai MPC standalones. It grazes a tiny slice off what you play and repeats it,
pitched up in steps, forward or backward, grabbed by hand (the GRAB footswitch) or on its own clock (AGR). A
GreasyCratez recreation: our own code and our own face, no brand, logo or text of the original in the plugin.

- uid `Grzr`, version 0.2.1, effect (stereo in / stereo out), with a circuit-bent BENT page.
- Needs MPC OS 3.10.1 or later, with External Plugin Support on (Preferences > Enhancements (Beta) > Enable
  Enhancements and External Plugin Support). On the MPC Sample it runs as Knob FX (firmware 1.4.0 or later; MIDI
  Config > Dev Enhancements (Beta), then Custom Plug-In Support). It does not load as an instrument. No MIDI.

## Controls

- **Volume** output level, parameter 0 (the host nudges it on load; gain only).
- **Grab** the repeat clock, in ms. **AGR** on = the slices are grabbed on that clock by themselves. **Grab hold** latches a grab.
- **Mix** dry/wet. **Pitch** steps each repeat up (unison to octaves above). **Size** how long a slice is.
- **F/R** play the slice forward or reversed. **XPD** points the expression jack at Pitch or Size. **Engage** bypass.
- Ours, on the EXP page: **Expression** (a virtual treadle), **Edge** (slice edge fade), **Width**, **Sync** (grab clock follows the MPC tempo), **Trails**.

## Pages and Q-Links

PEDAL, EXP and BENT, with Q-Links in vertical columns of four. Program Mode has its own map.

## BENT

Circuit-bent extras, inert while Bend is down (that path is the stock pedal): Bit Rot, Crystal, Scatter, Loopback,
Sag, Ghost and Chew (Whole / Chew / Swarm).

## Programs (23)

Init, Free Graze, Perfect Fifth, Octave Ladder, Two Octave Buzz, Machine Gun, Slow Mouthful, Reverse Slap, Freeze
Frame, Clang Garden, Wide Crumbs, Soft Join, Insect Choir, Synced Eighths, Treadle Climb, Heel to Size, and seven Bent programs.

## MPC Sample (Knob FX)

shortName `GRAZERZ`. Knobs: Size, Pitch, Mix. With Shift: Grab, AGR, F/R. Program 0 is the working default.

## Install

Copy `GreasyCratez - VST - Grazerz` (from the release zip) into a `VST2 Plugins` folder on a drive the MPC can see.

## Changes

- 0.2.1: the pedal and deck now lie on a butcher-block desk; fixed the EXP page background and the SYNC / TRAILS key caps. Sound, parameters and Q-Link map unchanged.
- 0.2.0: new 3D pedal skin (face print redrawn). Sound, parameters and Q-Link map unchanged.
- 0.1.x: first builds.

## Status

Tested on an MPC Key 61 (MPC OS 3.10.1.12) before release. Offline: DSP tests, validator 0 errors, host_sim PASS.
Not run on an MPC Sample. CPU not measured on hardware.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT, see LICENSE.
