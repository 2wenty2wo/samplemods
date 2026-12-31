# Coconutz

![Coconutz](docs/screenshots/coconutz.png)

Two worn 8-bit loopers steered by five oscillators that argue. An MPC effect by GreasyCratez.

**Status:** 0.2.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

## Using it
- **Program 0 "Init Echo"** records what you play and repeats it at once. Nothing needs patching.
- **LOOPERS**: Speed (pitch and loop time together), Pitch Amt (how far the patched signal moves Speed), Input, Loop (noon-ish
  keeps the loop, higher grows and clips, lower dies). **LOOP A / B** stops recording and keeps the loop. **FLIP** plays it
  backwards. **SKIP** jumps to the loop start (or anywhere, MORE). **CLEAR** empties both.
- **BRAIN**: five triangle oscillators (Slow, Low or Fast each), Speed, Chaos (0 = five steady triangles), tempo sync, Reseed.
- **PATCH**: a matrix for looper A; press the PATCH tab again for looper B. Each row is one patch: tap the socket under the
  signal (OFF clears the row), then set how much (below zero turns it upside down). ALL FIVE and GLITCH move the brain.
- **LOOPERS switches**: the five bat switches by the petals set each oscillator Slow, Low or Fast (tap to move one on).
- **MORE**: loop Size, tempo sync of the loop, the noise-reduction / off / gate switches, Width, Tone, Duck, Inputs
  (stereo or both on the mono sum), Soft Jumps (**on** by default; off = hard jumps), Speed / Loop / Hold for both.
- **BENT**: eight bends; off = bit-identical.
- Programs named **Drone:** sound with silence coming in. They go quiet with Mix at 0 or Loop at 0.
- **Knob FX (MPC Sample):** Speed (both), Chaos, Mix; Shift: Loop (both), Brain (speed), Hold (both loops).

## Two programs that wait for you
- **Punch In**: each loop is muted while you play and records what you play over the old pass. **Stop playing to hear it.**
- **Ghost Behind**: the echo is turned down while you play, and a loud loop stops new sound from getting in. Play, then leave a
  gap to hear the loop behind you.

## Worth knowing
- **The loops are not saved with the project.** A loaded project starts empty and passes your audio. The brain's seed is saved.
- A program pick keeps what is in the loops.
- Each looper holds 64 KB: 87 s at the slowest clock, 2 s at the fastest. "Size" uses a part of it (ours).
- The five petal lamps update about ten times a second; they are a picture, not controls.

## Measured (offline, this PC)
| Chaos | partner states in 60 s | pitch spread |
|---|---|---|
| 0 | 1848 | 0 octaves |
| 25 | 1241 | 1.9 |
| 50 | 940 | 3.7 |
| 100 | 494 | 6.8 |

- **First repeat** (program 0, against what you played): Mix 25 = -12 dB, 50 = -6, 75 = -2.5, 100 = the same level. Your own sound
  stays full up to Mix 50 and fades out above it.
- 36 programs: none more than 2.5 dB over your dry sound (pluck, pad, drums, 808, bass), peaks under 1. The older "at most +1 dB"
  limit does not apply to a looper, so `wet_check` reports programs over it.
- A silent input writes nothing into an empty loop; noise under about -42 dB is not recorded.
- CPU about 1.5 % of one core of the build PC with everything patched; the MPC figure is unknown.
- Not saved, and started again from the saved seed: the 8-bit dither and the bends' randomness.

## Looks
Four boxes of glued wood strips on a black pebbled lid: looper A, the brain with five carved
petals round a drilled grille, looper B and the loop / flip keys. Coloured knob caps show what a knob does. The sockets on
the boxes are decoration; patching is done on PATCH. The mascot on the BENT board is a monkey with a coconut.

## How it differs from our other loopers and drones
**Loopsy** is one studio-style loop with layers, undo and modifiers. **Knotz** cuts and splices one loop with a second play
head. **Snipz** is three short tapes with speed and filters. **Orpheuz FX** is eight drone voices that answer the input.
Coconutz is two loopers whose memory is 8 bit and runs at its own clock (so pitch and length are one thing and stored sound
is re-pitched), five cross-modulating oscillators as the only "composer", and a patch page that wires them into each other.

## Install
Copy the folder `GreasyCratez - VST - Coconutz` into a `VST2 Plugins` folder on a drive (MPC OS 3.10.1 or later), with
Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. On the MPC Sample it runs as Knob FX
(firmware 1.4.0 or later, see the SDK's `docs/knob-fx.md`). Build: `python tools/build.py plugins/Coconutz`;
tests: `python tools/run_tests.py`; skin: `python tools/make_skin.py [--render]`.

## Changes

- 0.2.0: first public release.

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
