# Karaokez

![Karaokez](docs/screenshots/karaokez.png)

A cheap karaoke echo chip, pushed much too far. By **GreasyCratez**.

The sound is one mechanism: a real 1-bit converter and 44 000 bits of memory, clocked at 44 000 / delay time bits a
second. Short times are clean; long times hiss, grit, lose their treble and distort; turning **Time** re-pitches what is
already in the memory. Nothing is faked with a bit-crusher. Modelled on the cheap chip delays of karaoke machines (our own code
and art; no maker or product name or logo in the plugin).

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.

**Needs** MPC OS 3.10.1 or later with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements
and External Plugin Support). It is an effect: it also runs on the **MPC Sample** as Knob FX (firmware 1.4.0 or later;
MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support; install through the microSD card in SD Card Access mode).

## Controls (MAIN)

| Control | What |
|---|---|
| Time | 30 ms to 2 s. Clean to about 380 ms (noon), then it falls apart. With Time Sync: 1/64 to 1 bar |
| Feedback | 0 to 110 %. Over 100 % it feeds itself, held by a limiter; the chip's own noise can start it |
| Dry / Wet | The first repeat against the dry hit (Init, 300 ms, filter open): 25 % -12 dB, 40 % -8 dB, 50 % -6 dB, 100 % equal. The dry stays at full level up to noon, then fades out |
| Input | Drive into the chip only. The dry is never touched |
| Crush Mush | A bigger integrator capacitor: the chip cannot keep up, dull and woolly |
| Crush Clock | The clock at half speed with half the memory, and unsteady: grittier and seasick |
| Crush Memory | Address faults and flipped bits: stutters and wrong pieces |
| Havoc | Runaway, held in: feedback past the limit whatever the knob says |
| Cutoff, Peak, Place | Resonant low-pass with a diode: In Loop (every repeat), After, or Off |
| Hiss | 100 % = the chip as it is. Less closes a gate on its noise |
| Rate, Depth, Shape, Target | LFO (0.05 to 200 Hz or synced) to Time, Filter or both. Shape tilts the wave |

**MORE:** LFO Wave (triangle / square; square on Time gives siren steps), Time Sync, LFO Sync, Level, Stereo (a second chip
up to 5 % off; off = mono echo), Ping-Pong, Duck, Low Keep, and a tempo gate pattern for each Crush switch.
**BENT:** Pin Short, Starve, Address, Ref Sag, Latch Up, Hum, Bend (off = none of them).
**Knob FX:** Time, Feedback, Mix; shift: Cutoff, Peak, Depth. 31 programs, four of them bent.

## Good to know

- Because the echo is loud, more Mix means more level: on a steady pad the programs are within 2 dB of the dry (the two
  self-playing ones are not). Every program's first repeat is within 12 dB of the dry hit (`python tools/run_tests.py echo`).

- The chip hisses with nothing coming in (about -60 dB short, -47 dB near noon, -28 dB at 2 s, in the wet). Turn Hiss down
  if you do not want that. Empty Stage Drone and Havoc Machine play on their own, on purpose.
- All its noise and faults start from fixed seeds. What is in the memory is not saved with the project.
- CPU on a PC core: about 0.7 % by default, up to about 2.5 % with everything on at the shortest time. Not measured on an MPC.
- What the original module's three switches do is not published; the three here are our own.

## How it differs from our other delays

- **Mantraz** is a desk delay: clean or tape-like echoes, a 24 dB filter and a valve. Karaokez is one mono-voiced 1-bit
  chip whose dirt cannot be separated from its time.
- **Lagz** also moves time and pitch with a clock, but plays grains, taps and tape heads from a multi-bit memory.
- **Tapeheadz** is a three-head tape echo with springs. Karaokez has no tape, no heads and no reverb.

MIT licence. `python tools/build_all.py` builds and checks everything.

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
