# Scatterz 0.1.0 · GreasyCratez

![Scatterz](docs/screenshots/scatterz.png)

A stereo reverb made of pieces. A real room smears a sound into one wash; Scatterz throws it against six points and you hear them
come back: rooms, ricochets, ratchets, endless clouds and reverse swells. Space moves the clock of the delay memory itself, so the
room shrinks, stretches, darkens and bends in pitch like tape.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or a 64-bit MPC; processor load on an MPC is not measured.

## Modes

| Mode | What you hear |
|---|---|
| **X1** | Six unevenly spaced taps. Small rooms, walls, flutter |
| **X2** | The same, twice as long and sparser. Nearer to a delay |
| **Matrix** | Eight lines feeding each other. Smooth clouds; Dwell full = endless |
| **Nonlinear** | Sixteen taps that grow louder. Reverse-like swells, gates |

It is not Swarmz (a delay where you place up to 64 echoes yourself) and not Spacez (twelve smooth reverb algorithms). Here the tap
spacing is fixed, and the clock and the grain are the instrument.

## Controls

| Deck column | Knob | What it does |
|---|---|---|
| Space | Space | Room size: the memory's clock. Long = darker. With Sync: 1/16, 1/8, 1/4, 1/2 |
| | Dwell | Feedback: how long it goes on |
| | Mode | X1, X2, Matrix, Nonlinear |
| | Sync | Off, Beat (on the MPC's tempo), Dot (dotted) |
| Tone | Preamp | -12 to +24 dB into the input stage; dirties dry and wet |
| | Filter | Low-pass on the reverb only; fully down is silent (swells) |
| | Grit | The converter's noise and coarseness |
| | Mix | Dry to wet |
| Move | Rate, Amount | LFO, on Space unless the mod matrix says otherwise |
| | Wave | Sine or a chaotic random |
| | FM Amount | A second, fast LFO bending the first |
| Play | Spread | 0 = dual mono; up = the taps thrown left and right |
| | Aux Mode | What the AUX footswitch does: Morph or Freeze |
| | Aux | AUX footswitch (stays down until tapped again) |
| | Engage | On / bypass |

Level (top right) is touch only. The pedal's own knobs and buttons play too: tap a round button to step its row of lamps.

**SHIFT page:** the mod matrix (how far the LFO moves Space, Dwell, Filter, Mix, Preamp), FM Rate, morph Rise and Fall, what Morph
adds (Space, Dwell, Filter, Mix), Smear (diffusion), Duck, Low Cut, Dry Kill, Mono In, Trails.

**BENT page:** turn BEND on first. Stick (a tap latches), Slip (the clock skips), Wires (swapped feedback), Drop (broken address
line), Back (pieces backwards), Starve (sagging preamp), Cross (sides soldered together).

34 presets: **Init** first, then rooms, sparse delays, clouds, swells, motion and five bent ones. Start with **Tile Stairwell** on
drums, **Pad Cathedral** on chords, **Backwards Curtain** on a vocal chop.

## MPC Sample (Knob FX)

| Knob | Main | Shift |
|---|---|---|
| 1 | Space | Mode |
| 2 | Dwell | Filter |
| 3 | Mix | Preamp |

The other controls stay at their defaults there (the Init sound: X1, about 180 ms, engaged).

## Installation

Copy **GreasyCratez - VST - Scatterz** into **VST2 Plugins** on an MPC drive. Use MPC OS 3.10.1 or newer. Under Preferences →
Enhancements (Beta), turn on Enable Enhancements and External Plugin Support. Rescan or restart. Load as an insert.

MPC Sample uses Knob FX on firmware 1.4.0 or newer. Copy via microSD in SD Card Access mode and enable MIDI Config → Dev
Enhancements (Beta) → Custom Plug-In Support.

## Limits

No MIDI (effects get none on the MPC), no expression or CV input, no pedal preset slots (use the MPC's). AUX does not have the
"hold for momentary" behaviour. CPU on the MPC is not measured; on a PC about 2 to 4 % of one core.

## Build

`python tools/build_all.py` in the GreasyCratez SDK checkout. The 3D pages: `python tools/stomp3d/bake.py` and
`... --page=shift` (Blender), results checked in under `tools/chassis*/`.

## Changes

- **0.1.0**: first version.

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Barlow Semi Condensed, Titillium Web, Archivo Black and Sedgwick
Ave under SIL OFL in tools/fonts.
