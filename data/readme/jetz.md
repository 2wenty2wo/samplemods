# Jetz

![Jetz](docs/screenshots/jetz.png)

A sweet, metallic bucket-brigade flanger for Akai MPC standalones, with a clock-shaped sweep, strong feedback and a
hand-set filter mode. Our own code and artwork. By GreasyCratez.

**Status: 0.1.0, tested on the MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-25.**

Needs MPC OS 3.10.1 or later with external plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements
and External Plugin Support).

## Controls

On the pedal:

| Control | What it does |
|---|---|
| COLOR | Feedback: from a soft wash to the edge of whistling |
| RANGE | How far the sweep reaches. In Filter Matrix it sets the notch by hand |
| RATE | Sweep speed, 0.05 to 10 Hz (does nothing in Filter Matrix) |
| FILTER MATRIX | Stops the sweep |
| Footswitch | Engage (bypass is bit-exact) |

Ours:

| Control | What it does |
|---|---|
| Manual | Slides the sweep window up or down |
| Mix | Against the untouched input |
| Stereo | Right side's sweep lags the left by 0 to 180 degrees |
| Era | '76 (deeper, darker), Deluxe (standard), 18V (cleaner, a little wider) |
| Sync, Division | 8 bars to 1/16, locked to the song while it plays |
| Invert | Negative feedback |
| Envelope | Playing level pushes the sweep up (+) or down (-) |
| Level | Output trim |
| Low Keep | Lows below this frequency stay unflanged |
| Drive, Tone | Input push and tilt |
| Matrix Glide | How smoothly a hand-set sweep moves |

The picture on the deck is the comb of notches for the Range position (Deluxe era, hand-set); the small paper plane
under it shows Manual. It does not move with the LFO.

The effect is never louder than what you play: a slow governor on the flanged side holds resonant settings down
(tails are kept). wet_check: 0 FAIL over 18 rows; 2 WARN, both bent on purpose: Clock Whistle and Runaway Jet lift
a very quiet input (+15.6 and +18.8 dB over it), because the whistle and the self-oscillation have their own level.

## Pages and Q-Links (Key 61, vertical columns)

| Page | Column A | Column B | Column C | Column D |
|---|---|---|---|---|
| PEDAL | Rate, Range, Color, Matrix | Manual, Mix, Stereo, Era | Sync, Division, Invert | Envelope, Level, Engage |
| MORE | Low Keep, Drive, Tone, Glide | | | |
| BENT | Clock Leak, Starve, Limit Off, Divide | Audio Clock, Wobble, Wiring, Bend | | |

## BENT

Every bend does nothing while Bend is down. Clock Leak (a whistle that follows the sweep), Starve, Limit Off (Color
goes into self-oscillation, bounded), Divide (stepped, gritty), Audio Clock, Wobble, Wiring (STOCK / CROSS / ZERO:
through-zero flanging).

## Programs

Init, Runway Sweep, Liquid Chorus, Glass Bell, Drum Takeoff, Bass Undertow, Wide Sky Keys, Touch Quack, Hollow Pipe,
Seasick Tape, Eight Bar Ascent, Dusty Basement, Eighth Note Zip, and Bent: Clock Whistle, Runaway Jet, Through Zero,
Crushed Buckets.

## MPC Sample (Knob FX)

| Knob | Normal | With SHIFT |
|---|---|---|
| 1 | Rate | Matrix (flips at half turn) |
| 2 | Range | Mix |
| 3 | Color | Manual |

Program 0 is engaged, sweeping at 0.32 Hz, Range 7.0, Color 4.5, Era Deluxe, Sync off.

## CPU and memory

Measured on the build PC only: the worst program (Glass Bell) takes 1.4 % of one core. Engine memory 128 KB.

## Not done / our reading

Sweep range, era voicings and control laws are our reading; nothing has been compared by ear with a hardware unit.

## Changes

* **0.1.0** (2026-12-25): first public release.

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

MIT, see LICENSE.
