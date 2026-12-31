# Rapidz (GreasyCratez)

![Rapidz](docs/screenshots/rapidz.png)

A throbbing lamp swirl and an overdrive in one effect, which can swap places. Version 0.1.0.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

The circuit values, times and curves are our own.

## Use
- **Vibe**: Dry (0), Chorus (50 %), Vibrato (100 %). **Speed** 0.5 to 10 Hz, or note values with Sync. **Intensity** depth.
  **Vibe Voice**: Swirl (classic vibe), Deep (higher, resonant, nearer a phaser).
- **Drive**, **Tone** (noon neutral), **Level**. **Drive Voice**: Crunch (mid push), Open (less mid, smoother).
- **Swap**: off = Vibe into Drive, on = Drive into Vibe. **Drive On** / **Vibe On** are the footswitches. Both off = dry, bit for bit.
- Deck: Width, Low Cut. SHAPE page: Throb, Gate (off by default), Output.
- Look: teal metal box, silver knobs, navy river. The five lamps at the left show Speed. The voice keys are on the deck.
- BENT page: Burnout, Dead Cell, Starve, Drag, Flap, Rectify, Thump; Bend switches them all in.
- MPC Sample Knob FX: Vibe, Speed, Drive; shift Intensity, Tone, Level.
- 29 programs, 4 of them bent.

## Against Vibez
Vibez is one vibe voice with a treadle and a soft preamp. Rapidz copies its lamp and photocell engine for the first
voice and adds: a second, deeper vibe voice; a two-voice 8x oversampled overdrive; the order swap; a gate.

## Limits
- Under 150 Hz the drive is bypassed (clean lows), so 808s and kicks keep their weight. With default controls our drum,
  808 and bass loops come out at most 2.7 dB under dry; any program at most 4.6 dB, except **Thin And Fizzy**, which
  thins the sound on purpose (Low Cut and a bright tone, down to -11 dB on the 808).
- A -40 dBFS line comes up about 9 dB at full Drive.
- No MIDI, expression or pedal presets (effects get none). No momentary footswitch hold.
- The drive adds about 1.2 ms delay while on (the clean lows are delayed to match).
- CPU: 1.6 % of one core of the build PC; MPC CPU not measured.

## Build
`python tools/build_all.py` (skin bake: `python tools/stomp3d/bake.py` and `--page=more`, needs Blender).
Install needs MPC OS 3.10.1+ with External plugins enabled; on MPC Sample firmware 1.4.0+ with Custom Plug-In Support.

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

## Licence

MIT, Copyright (c) 2026 GreasyCratez. Original DSP and artwork. Fonts under the SIL Open Font License, in `tools/fonts/`.
