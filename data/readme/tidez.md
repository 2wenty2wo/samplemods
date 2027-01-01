# Tidez

![Tidez](docs/screenshots/tidez.png)

Tidez is a stereo tremolo for standalone Akai MPCs that flows between two settings. It is modelled on a
tremolo-and-expression pedal from 2024. Set the tremolo two ways and save them as **A** and **B**. A second, slow LFO
then carries Rate, Depth and Exp Out from A to B and back. You choose how it travels: non-stop, a round trip, one way,
a jump, or an 8-step sequence. A tremolo becomes a helicopter wind-up, a surf chop that speeds into a stutter, or a
pattern that changes every bar in time with the MPC.

![Tidez, PEDAL page](docs/skin-preview/Tidez%20-%20PEDAL%20(clean).png)

Each page shows the pedal on the left, rendered in 3D. Its knobs, LEDs, buttons and footswitches work by touch. The
deck on the right holds the Q-Link columns. The BENT page has seven circuit bends.

Not affiliated with or endorsed by the makers of the original hardware.

**Status:** 0.1.0 (2026-12-18), first public release. Built and tested offline: the DSP tests pass, the validator reports
0 errors and 0 warnings on arm32 and arm64, host_sim PASS, `preset_report_check` PASS, `level_check` within the house
window, `wet_check` 20/20 PASS, Knob FX check clean, and the desktop editor shows every tab. Tested on the MPC Key 61
(MPC OS 3.11.0.12), 2026-12-18. Not tested on other MPC models or on the MPC Sample.

## Requirements

* An MPC with MPC OS 3.10.1 or later.
* On the MPC, set **Preferences > Enhancements (Beta) > Enable Enhancements** and **External Plugin Support**.

## Install

1. Copy the folder `GreasyCratez - VST - Tidez` into the folder `VST2 Plugins` at the root of an MPC drive.
2. Restart the MPC.
3. Add Tidez as an insert effect: **External VST Plugins > GreasyCratez > Tidez**.

To remove Tidez, delete the folder.

## MPC Sample (Knob FX)

Tidez also runs on the MPC Sample as a Knob FX. You need firmware 1.4.0 or later. Set **MIDI Config > Dev
Enhancements (Beta) > Custom Plug-In Support**. Install Tidez through the microSD card in SD Card Access mode. The
MPC Sample shows no plugin pages. The other controls keep the values of the loaded program.

| Knob | Without Shift | With Shift |
|---|---|---|
| 1 | Trem Shape | Phase (stereo) |
| 2 | Trem Rate | Type (VCA / Opto / Harmonic) |
| 3 | Trem Depth | Volume |

## The pedal

| Control | What it does |
|---|---|
| TREM SHAPE | Saw Up, Saw Down, Shark, Hump, Sine, Triangle, Square, Pulse, Stairs, and RND (random rests: some periods drop out). |
| TREM RATE | 0.2 to 25 Hz. With TREM SYNC on it becomes a ratio of the beat: 1:1, 3:4, 2:3, 1:2, 1:3, 1:4, 1:6, 1:8. |
| TREM DEPTH | Off at the left, full chop at the right. |
| EXP OUT | The pedal has a jack here that drives another pedal. In Tidez it drives a built-in second effect, chosen with EXP DEST (MORE page). |
| VOLUME | Unity at noon, up to +10 dB. |
| LFO SHAPE | How the flow travels from A to B: log, linear or exp ramp, log, linear or exp triangle, sine, square, RND (a new random point between A and B each time), SEQ (the 8-step sequencer). |
| LFO RATE | The time from A to B, 30 s down to 0.4 s. With LFO SYNC on it counts beats: 32, 16, 12, 8, 6, 4, 3, 2, 1.5, 1. |
| A, B | Tap to recall that end; tap again to go back to Live. Moving a knob after a recall takes over that knob. |
| CLEAR | Clears both ends. In SEQ it picks the step to edit. |
| PRESET | Steps through the four preset slots and Live. |
| TRIGGER MODE | Non Stop (runs until you press TRIGGER again), Round Trip (A to B to A), One Way (A to B; the next press goes back), Jump A/B (no morph, a jump), Moment (runs while TRIGGER is on). |
| TAP SYNC | Lamps for TREM SYNC and LFO SYNC; the button switches them. |
| BYPASS | The footswitch. Off is a clean bypass (a short fade, then the input bit for bit). |
| TRIGGER | Starts the flow. A press while it runs goes back to the start. With sync on, it starts on the next beat. |
| TAP | Tap a tempo when CLOCK is set to Tap. Its lamp blinks on the beat. |

The LEDs show what is happening. The three LEDs under the knobs light when that knob differs between A and B. The row
between A and B shows where the flow is. The preset and trigger rows show the slot and mode. In SEQ, four lamps light
the step that plays.

## The deck pages

| Page | Q-Link columns (top to bottom) |
|---|---|
| PEDAL | TREM: Shape, Rate, Depth, Volume · FLOW: LFO Shape, LFO Rate, Exp Out, Trig Mode · SWITCHES: Trem Sync, LFO Sync, Trigger, Bypass |
| FLOW | ENDPOINT A: Rate, Depth, Exp, SAVE A · ENDPOINT B: Rate, Depth, Exp, SAVE B · SLOTS: Endpoint, SWAP A/B, Preset, STORE |
| SEQ 1-4, SEQ 5-8 (press SEQ again) | one column per step: Shape, Rate, Depth, Exp; STEPS (1 to 8) at the top right |
| MORE | STEREO: Phase, Input, Type, Smooth · EXP + CLOCK: Exp Dest, Exp Source, Clock, Tap BPM · a short guide card |
| BENT | the circuit bends (below) |

SAVE A / SAVE B store what you hear into that end. STORE saves the current setting into the chosen preset slot.

### What Tidez adds (ours)

| Control | What it does |
|---|---|
| PHASE | The right channel's tremolo phase, 0 to 359 degrees. 180 is ping-pong. |
| INPUT | Stereo, or Mono (the two inputs summed first). |
| TYPE | **VCA** (clean, like the pedal). **Opto**: a light cell that falls fast and recovers slowly, with deeper troughs. **Harmonic**: low and high bands pulse in opposite phase, like a 60s amp. |
| SMOOTH | Rounds the edges of square, pulse and stairs waves, 1 to 25 ms. |
| EXP DEST | What EXP OUT drives: Off, Lowpass, Highpass, Pan or Drive. EXP SOURCE picks the tremolo or the LFO as its source. |
| CLOCK | MPC (the song tempo, locked to the beat grid) or Tap (TAP and TAP BPM). |

## Programs

19 programs: Init Pulse, Surf Chop, Slow Bloom, Heli Rise, Ping Pong Room, Brown Harmonic, Opto Swell, Random
Rests, Drift S&H, Step Machine, Wah Tide, Auto-Pan Tide, Jump Cut, Round Trip Dive, Fuzz Gate, and four Bent
programs (Brownout, Bleeding Square, Starved Chop, X-FM Wobble). They are level-matched to the dry signal
(-4.0 to +0.6 dB on pluck and pad; no program goes more than +0.5 dB over its input in `wet_check`). Picking a
program moves the knobs on the screen to its values.

## BENT (REV GC-89)

The control board after a circuit bender. **BEND** off is the stock pedal, bit for bit.

| Bend | What it does |
|---|---|
| Xtal | The processor's clock crystal on a pot: the rates sag and wander. |
| Bleed | The control voltage leaks into the audio: the tremolo thumps. |
| Bit Rot | The DAC loses its low bits: the gain moves in steps. |
| Starve | The VCA's supply is starved: sputter and squash in the troughs. |
| X-FM | EXP OUT patched back into the rate: the tremolo modulates its own speed. |
| Glitch | Firmware stalls: skipped phase and frozen gains. |
| Core | Stock, Overclk (every rate doubled and stepped), Brownout (random resets). |

## Not implemented

* The pedal's CV / clock input, relay bypass and global settings (no jacks on an MPC).
* Hold gestures: the MPC's touch keys have no "held", so saving, swapping and clearing have their own keys. Moment
  trigger mode runs while TRIGGER is latched on.
* EXP OUT sits on the wet path, so BYPASS also bypasses EXP DEST. On the pedal the EXP jack keeps working in bypass.

## CPU

About 0.3 % of one desktop core per block in host_sim (148x real time in the DSP test with the Lowpass destination,
the heaviest program). Expected to be a few percent of one core on an MPC. Not yet measured on hardware.

## Build

From this folder: `python tools/build_all.py` (DSP tests, native build, skin, LED glow, arm32 + arm64, validate,
host_sim, zip). The pedal is rendered in Blender 5.1: `tools/face_paint.py` paints the face print,
`tools/render_pedal.py` renders the plate, `tools/render_deck.py` renders the deck knobs and footswitches, and
`tools/make_skin.py` draws the live parts and pages.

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

MIT (see LICENSE). Code, DSP and art are our own. The original pedal's manual was read as a reference only and is
not included. Fonts are under the SIL Open Font License (see `tools/fonts/`).

## Changes

* **0.1.0** (2026-12-18): first public release.
* **0.1.1** (2026-12-31): skin only: the pedal and its control deck lie on a butcher-block desk.

