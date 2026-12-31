# Moonbitz 0.1.0 · GreasyCratez

![Moonbitz](docs/screenshots/moonbitz.png)

**A crushable repeater and an octave-shimmer room on one bendable clock, played by a step sequencer.** Turn **Clock**
and everything stored in the repeats and the reverb bends in pitch and time. The sequencer jumps that clock in musical
intervals.

**Status:** tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Install

Copy `GreasyCratez - VST - Moonbitz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later**
and External plugins switched on (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support).
On an **MPC Sample** (firmware v1.4.0 or later) it runs as Knob FX: MIDI Config → Dev Enhancements (Beta) → Custom
Plug-In Support, installed through its microSD card in SD Card Access mode.

## Signal

In → **Digital Repeater** → **Ambience** → out. Each section has its own on switch and its own **Kill Dry**. One
**Clock** (1 kHz to 72 kHz) runs both. Repeats are mono, the dry sound stays stereo.

## Controls

* **Clock** 1k to 72k, 36k at noon. Lower = longer times, lower pitch of what is stored, darker and grainier.
* **Repeater:** **FX Level** (up to +6 dB), **Time**, **Feedback** (full = the loop holds, "Infinite"; short Time makes
  micro loops), **Sample Rate** (more reduction clockwise), **Crush** (what goes into the reducer: delay only at left,
  dry only at right, a mix between).
* **Ambience:** **FX Level**, **Diffusion** (decay and octave shimmer together; full is near endless), **Filter**
  (low-pass on the reverb, with three spots that ring).
* **Sequencer:** **Step Size** (tiny, then minor second to octave), **Mode** (up 2 / 3 / 4 / max, down 2 / 3 / 4 / min,
  up-down, up-down max, random), **Rate** (2 s to 5 ms; very fast sounds like ring modulation). Steps that would leave
  1k to 72k do not happen.
* **Setup:** **Seq Clock** Rate, Tempo (the MPC's tempo, with **Division**) or Manual (**Step** key). In Rate and Tempo, Step moves the
  pattern on by one. **Tap** sets the
  step time; turning Rate takes over again. **Clock Moves** Both, Repeater or Ambience (the other holds 32 kHz).
  **Kill Dry** keys, **Tails**, **Step Glide**, **Width**, **Clock Noise**, **Volume**.
* **Bent** (off unless **Bend** is up): Jitter, Stuck, Rot, Whine, Cross, Starve, Slip.

## Pages and Q-Links

Q-Link columns run top to bottom.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Step Size, Mode, Rate, Sequencer | Clock, Crush, Sample Rate, Volume | Repeat Level, Time, Feedback, Repeater | Reverb Level, Diffusion, Filter, Ambience |
| SETUP | Seq Clock, Division, Tap, Step | Clock Moves, Kill Dry Rep, Kill Dry Amb, Tails | Step Glide, Width, Clock Noise, Volume | |
| BENT | Jitter, Stuck, Rot, Whine | Cross, Starve, Slip, Bend | | |

The pedal's own knobs and switches can be touched too; they are the same controls as the deck.
The lamp over a footswitch lights while its section runs. Touch the lamp for Tap or Kill Dry; its ring turns red when the
dry sound is killed.

## Programs

41 programs: Init, **Delay** (6), **Loop** (3), **Crush** (4), **Sky** (7: reverb and shimmer), **Seq** (11),
**Drums** (3), **Bent** (6).

## Knob FX (MPC Sample)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Main | Clock | Feedback | Diffusion |
| SHIFT | Time | Sample Rate | Sequencer |

Everything else stays at Init's values.

## Honest notes

* Turning Sequencer on or a program that runs it changes the pitch of what you hear only in the repeats and the reverb;
  the dry sound is never changed.
* Clock moves bend stored sound; fast moves can sound stepped. That is how a clocked delay behaves.
* Feedback at full keeps looping until you lower it. Moving Time or Clock while it holds can get loud; a limiter keeps it
  under full scale.
* A slow clock adds noise below 8 kHz (**Clock Noise** 0 turns it off). A section that is off makes no noise.
* **Level:** programs sit within about 4 dB of bypass on guitar, drum and 808 material. **Sky: Wet Only Wash** is 2.4 dB
  low on a bass line summed to mono, because the dry sound is off and the reverb is wide.
* Left out: CV out, EXP / CV in, the sync jack (use Seq Clock: Tempo), 9 V and relay bypass. Use Q-Links or automation
  in place of an expression pedal.
* Tap and Kill Dry have their own keys.
* CPU: about 1 % of one core of the build PC; on an MPC it is unmeasured and will be several times that.
  Memory 0.73 MB per instance.

## Changes

- 0.1.0: repeater, shimmer room and sequencer, 41 programs.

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
