# Jitterz

![Jitterz](docs/screenshots/jitterz.png)

*What you just played, stuck.* A stutter effect for Akai MPC standalone hardware, by GreasyCratez.

Jitterz records the input all the time. Switch the loop on and the last piece of it stutters round; switch it off and
recording goes on. The big dial sets the piece, in milliseconds or in note values of the MPC's tempo. Turn it while the loop
runs and the pitch bends, as when an echo chip's clock changes.

**Status:** 0.1.2, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.
CPU load on the MPC has not been measured.

## Playing it

- **Momentary** (right footswitch, HOLD key): loops while your finger is down. **Latching** (left, LATCH key): holds it on and
  turns the momentary switch round.
- **Feedback**: far left plays the piece once, the middle zone holds it for ever, the top runs away into soft distortion.
- **Effect**: LAYER (what you play goes on top; Dry Out is inverted), LOOP (loop only), MUTE (no loop: Dry Out sets the cut or boost).
- **Auto** (works while one switch is engaged): GATE or DUCK, driven by the LFO, the playing (ENV) or both.
- **Mod**: Up, Smooth or Down on the clock, so pitch and length move together.
- **Sync** MPC: Length in note values, the LFO locked to the song position. **Quantize** makes a press wait for the grid.
- Ours: Ratchet, Slide, Reverse, Chip (Clean to Broken), Fade, Tone, Width, Mix.
- Ours: a piece louder than the last two seconds of playing (a kick grabbed without its tail) is turned down, 7 dB at most.

Pages: **PEDAL** (four Q-Link columns), **MORE** (two), **BENT** (two). 32 programs, 4 of them bent.

## Init

Latch on, Auto Gate by the LFO, one cycle a beat, Length 1/8: the second half of every beat plays the first half again.
It does this by itself as soon as the MPC gives a tempo (120 BPM if it gives none).

## Loudness

Repeating a hit where its tail was is louder than the playing for a moment. `wet_check` has no FAIL; its WARN rows are
for that reason: the defaults (Init), Note Catcher, Ducking Echo, Tape Stop, Crossed Lines; Runaway Chip is meant to pile up.
Swelling Wall also warns that Mix 0 is not unity: its Level is turned down 2.5 dB.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | Length | Mod Depth |
| 2 | Rate / Sens | Effect |
| 3 | Feedback | Chip |

## Install

Copy the folder `GreasyCratez - VST - Jitterz` into a `VST2 Plugins` folder on a drive. The MPC needs MPC OS 3.10.1 or later, with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support on. It also runs on the MPC Sample as
Knob FX (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support), installed through the
microSD card in SD Card Access mode.

## Build and test

    python tools/build_all.py       everything; the skin's 3D bake is separate: python tools/stomp3d/bake.py [--page=more]

## Changes

- 0.1.2: the momentary footswitch and the HOLD keys are now touch strips that spring back. The keys of 0.1.1 did nothing on some MPCs.
- 0.1.1: the momentary footswitch and the HOLD keys now stay down for as long as you press. The text on the MORE page says where AUTO is.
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
