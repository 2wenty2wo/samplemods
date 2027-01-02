# Cavernz (GreasyCratez)

![Cavernz](docs/screenshots/cavernz.png)

A dream-pop cathedral: delay, reverse grains, octave voices and a long chorused reverb, all at once, all running off one
12-bit clock. Effect.

**Status:** version 0.1.0. Tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Controls
- **CAVERN**: the pedal (three sculpted caps: Clock, Blend, Balance; pins Repeat, Reverse, Oct Blend, Octave; Tap /
  Freeze toggle; two footswitches) and a deck in Q-Link columns: Clock, Blend, Balance, Repeat / Reverse, Oct Blend,
  Octave, Time / Decay, Bloom, Chorus, Tone / Freeze, Duck, Output, Effect On.
- **MORE**: Sync, Clock Mode, Tap / Freeze, Width, Pre Delay, Low Cut, Mod Rate, Drive.
- **BENT**: Bit Rot, Drunk Clock, Loose Head, Cave Leak, Wrong Pipe, Cave In, Bat Ring, Bend. Bend off changes nothing.
- 30 programs and 4 "Bent:" programs; the first five are the big washes. Knob FX: Clock, Blend, Balance; shift
  Repeat, Decay, Oct Blend.

## How it behaves
- **Clock** 6 to 32 kHz moves the whole box: slower is longer, darker and lower; turning it bends the tails.
- Delay time: up to 1 s at 32 kHz, about 6 s at 6 kHz, or synced to the MPC tempo. Clock Mode "Hold Time" keeps the
  delay time while the clock changes.
- **Left footswitch** is Freeze. With the toggle on Tap it still flips Freeze, and two flips 0.1 to 5.9 s apart set
  the delay time.

## Limits
- Cathedral Wet and Only Cave Wet are all (or nearly all) wet, as their names say, and thin drums and 808 on purpose.
- The lamps on the pedal follow their switches; none of them follows the signal level.

## Install

Copy `GreasyCratez - VST - Cavernz` into a `VST2 Plugins` folder on a drive. MPC OS 3.10.1 or later, with Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support. On an MPC Sample (firmware 1.4.0 or
later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support) it runs as Knob FX, installed through the microSD card.

## Changes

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

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
