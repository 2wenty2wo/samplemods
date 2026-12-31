# Sidebandz

![Sidebandz](docs/screenshots/sidebandz.png)

A big stereo frequency shifter pedal for Akai MPC standalone, by GreasyCratez: endless barber-pole rises and falls, metal
drums, ring modulation in tune, wide hertz detune, pitch shift, and forward and reverse echoes that move further with every
repeat. Our own code and artwork.

**Status: 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12).**

## What a frequency shifter does

It moves every partial of a sound by the same number of **hertz**, so harmonics stop being multiples of each other. A few
hertz swirl and beat, tens of hertz go out of tune, hundreds turn to metal. **A** goes up, **B** goes down; both together are
ring modulation. A pitch shifter (also in here) moves everything by the same ratio, and stays in tune.

## Signal

input > Low Keep takes the lows out > Squelch > delay line (forward or reverse) > Tone > shifter > Mixture of A and B > kept
lows added back > Blend with the dry sound. Two loops: **Feedback** goes round the delay line (every repeat is shifted once
more, or only once). **Regen** goes round the shifter alone and is **Density** long: the barber-pole flanger. With Delay at
Off, Feedback is a loop of Density length too. Both loops run into a soft limiter (**Ceiling**).

## Pages

**PEDAL:** the pedal (every control touchable) and our deck. **ALT:** the pedal's second layer, clocks, TAP and holds.
**DIAL:** a black panel with the big calibrated dial. **BENT:** circuit bends on the board.

| Page | Q-Link column 1 | column 2 | column 3 | column 4 |
|---|---|---|---|---|
| PEDAL | Shift, Range, Blend, Feedback | Delay, Rate, Depth, Wave | Mixture, Mode, Density, Structure | Repeats, Length, Shift On, Engage |
| ALT | Shift L/R, Blend L/R, Delay L/R, Depth L/R | Phase L/R, Rate, Mod To, Tone | Split, Shift R, Input, Level | Delay Clock, Rate Clock, Bypass, Structure |
| DIAL | Shift | Fine, Squelch, Mixture, Range | Regen, Regen From, Density, Ceiling | Self FM, Low Keep, Tone, Dial Law |
| BENT | Leak, Whine, Drift, Lock | Scramble, Starve, Osc, Bend | | |

### The shifter

| Control | What it does |
|---|---|
| Mode | Transpose (-12 to +12 semitones), Detune (+/-50 cents), Frequency (hertz) |
| Shift | How far. The value window says hertz, degrees, cents, semitones, a note length or a note |
| Range | 0 Hz (the dial turns the phase, +/-180 degrees), Exp (2 Hz to 2 kHz), 5, 50, 500 Hz, 5 kHz each way, **Beat** (one swirl per note length at the MPC's tempo), **Note** (a note's frequency, C-1 to C8) |
| Dial Law | Linear, Curved (fine near zero), Phase Mid (the middle third of the dial turns the phase) |
| Fine | +/-220 Hz, very fine near zero; +/-50 cents in the pitch modes |
| Mixture | A only (up), Ring A+B in the middle, B only (down) |
| Regen, Regen From, Density | The shifter's own loop: amount, taken from Down, Up or Combi (left from down, right from up), 0.4 to 30 ms |
| Squelch | Shuts the shifter below this input level (-60 to 0 dB). Its lamp says it is armed, not that it is open |
| Low Keep | Everything below this frequency (30 to 600 Hz) stays unshifted, so kicks and 808s keep their weight |
| Self FM | The input bends the shift, up to 3 kHz |
| Shift On | The SHIFT footswitch: off = a plain delay |

### Echo, modulation, stereo

| Control | What it does |
|---|---|
| Delay, Length | Time; the knob's end is 400, 800, 1600 or 3200 ms |
| Delay Clock, Rate Clock | Free, Tap, or MPC tempo: Delay then picks 1/32 to 1/1, Rate 4/1 to 1/32 |
| Repeats | Reverse, Forward (shifted again each time), Fwd Once, Rev Once (shifted one time) |
| Feedback | Sings by itself from 80 % (shown as oo) |
| Structure | Series (left into right), Parallel, Ping Pong |
| Tone | Dark to full at 70 %, then brings the attack forward |
| Rate, Depth, Wave, Mod To | Nine waves (sine, triangle, ramp up, ramp down, square, step, smooth, envelope, inverse envelope) to level, shift or delay. With an envelope wave Rate is how fast it lets go |
| Shift L/R | Transpose: twelve fixed pairs (unison, octaves, chords, inversions), mirrored to the left. Otherwise one side fades to zero shift, then turns over |
| Delay L/R, Blend L/R, Phase L/R, Depth L/R | Left against right; middle = the same |
| Split, Shift R | A separate shift for the right side |
| Input | Stereo or mono into the shifter |
| Bypass | Trails, Clean, or Mute (silent when off) |
| Tap, Hold Shift, Hold On | Touch keys: tap twice for the tempo; the holds flip Shift On or Engage while touched |
| Level, Engage | Output trim; the ON footswitch, bit-exact when off |

The RANGE and WAVE buttons on the pedal step through their choices. One lamp = 5, 50, 500, 5k; all four = Exp; none = 0 Hz;
the outer two = Beat; the inner two = Note. WAVE lamps: 1, 1+2, 2, 2+3, 3, 3+4, 4, the outer two, all.

### BENT

Nothing here does anything until **Bend** is on. **Leak** lets the wrong sideband through, **Whine** the carrier, **Drift**
wanders, **Lock** makes the oscillator stick and slip, **Scramble** reads the wrong delay address, **Starve** makes loud
notes sag, **Osc** feeds the multipliers a sine, a square or steps.

## Programs

Init (a slow barber pole), Endless Rise, Endless Fall, Wide Hertz, Drum Metal, Beat Throb, Ring In C, Robot Voice, Clangor,
Dub Spiral, Reverse Descent, Octave Ladder, Detuned Chorus, Minor Cloud, Dice Arp, Talking Metal, 808 Halo, Self Bent FM,
Bent: Loose Dome, Bent: Stuck Carrier, Bent: Bad Address, Bent: Brown Out.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Shift | Feedback | Blend |
| Shift | Mixture | Range | Delay |

Init is engaged: Shift sets how fast the barber pole turns and which way, Feedback how deep it is, and Range takes the same
knob from swirl to metal. Needs MPC Sample firmware 1.4.0 or later (MIDI Config > Dev Enhancements (Beta), then Custom
Plug-In Support), installed on its microSD card in SD Card Access mode.

## Installing (standalone MPC)

MPC OS 3.10.1 or later. Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. Copy the folder
`GreasyCratez - VST - Sidebandz` into a `VST2 Plugins` folder on a drive.

## CPU and memory

0.7 to 1.3 % of one PC core at 48 kHz across the programs (best of six runs on a busy PC; single runs read up to 2.7 %); an MPC core is several times slower. Not measured on an MPC. The delay
lines take about 4 MB per instance.

## Limits

* No MIDI, expression pedal, CV or remote switch: Q-Links, automation and programs do that on an MPC.
* The hold keys use the MPC's reset-on-release gesture; that has not been tried on hardware for this plugin.
* The pitch modes add 13 to 23 ms of their own (measured, depends on the interval) when Delay is shorter than that.
* Reverse is at least 20 ms long, and a clocked delay longer than its memory is halved until it fits.
* A shift down past zero folds back up. That is what the effect does, not a fault.

## Build

`python tools/build_all.py` (needs Pillow and numpy). `python tools/demo.py` renders every program to `build/demos/`. The 3D
plates in `tools/chassis*/` are committed; re-bake them with `python tools/stomp3d/bake.py`, `--page=alt` and `--page=dial`
(needs Blender).

## Changes

* **0.1.0** (2026-12-23): first version.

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

MIT licence. Copyright (c) 2026 GreasyCratez. No third-party DSP code; Barlow Semi Condensed, Titillium Web and Sedgwick Ave
(OFL) are used for the skin art (licences in tools/fonts).
