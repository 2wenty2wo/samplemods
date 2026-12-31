# Mayhemz

![Mayhemz](docs/screenshots/mayhemz.png)

A touch pad full of effects for Akai MPC standalones, by GreasyCratez. Slide a finger over the light pad and up to three of
31 effects follow it at once. Its own design, inspired by the performance touch pads DJs and live acts have used since the late 1990s.

**Status: 0.2.0, tested on the MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample.**

## Play it

1. Put it on a track, a submix or the master as an insert effect.
2. **PAD**: touch the lights. X is left to right, Y is bottom to top.
3. **EFFECTS**: tap A, B or C, then tap an effect. The dark glass says what X and Y do.

| On PAD | What it does |
|---|---|
| X, Y (Q-Links) | Turning one counts as touching the pad, so you can play without the screen. Automation of X and Y does the same |
| A, B, C | Switch that effect on or off (lit = on). The display shows the last one you tapped. A slot with no effect stays dark; choose one on EFFECTS or with the Effect Q-Links and it lights up |
| Tail | An echo in time with the song that rings when you lift your finger |
| HOLD | The effects stay on when you lift your finger |
| MOTION | REC waits for your finger, records it for the Motion Length, then plays it in a loop |
| MUTE | Shuts the input; echoes and reverbs ring on |
| 1 to 8 | Recall a whole setup. WRITE, then a number, stores one. Memories keep which effects are on. Memories and the motion are saved with the project |

Loops and echoes use what was played just *before* you touch the pad, so they catch a hit you have already heard.

**SLOTS** sets, per effect: Depth, which axis drives it, Flip, and When (Pad, Always, Never); also Rise, Release, Glide and
Series / Parallel. **MOTION** sets the loop, the Tail, Keep Low (bass under this never meets an effect) and the notes of the
Vocoder and Lead Synth.

## Effects

Low Pass, High Pass, Band Pass, DJ Filter, Vowel, Decimator, Distortion, Ring Mod, Flanger, Phaser, Chorus, Pitch Shift,
Slicer, Wobble, Auto Pan, Echo, Tape Echo, Ping Pong, Reverse Echo, Looper, Reverse Loop, Pitch Loop, Grain Shift, Freeze,
Brake, Reverb, Big Space, Vocoder, Lead Synth, Siren, Noise Sweep.

## MPC Sample (Knob FX)

| Knob | Normal | SHIFT |
|---|---|---|
| 1 | X | Effect (A) |
| 2 | Y | Hold |
| 3 | Depth | Tail |

Program 0 on the MPC Sample: DJ Filter. Turn X or Y to hear it; Hold keeps it on.

## Install

Copy `GreasyCratez - VST - Mayhemz` into a `VST2 Plugins` folder on a drive of the MPC. MPC OS 3.10.1 or later, and
Preferences, Enhancements (Beta): Enable Enhancements and External Plugin Support. MPC Sample: firmware 1.4.0 or later.

## Not in it

- No pressure: the MPC's screen does not send any. The third dimension is Depth, on a Q-Link.
- No sampler with its own pads (the MPC is one), and no BENT page yet.
- One finger at a time. CPU on an MPC has not been measured; on a PC the three heaviest effects together take under 1 % of a core.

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

MIT (see LICENSE). Fonts: Barlow Semi Condensed and Titillium Web, SIL Open Font Licence. All DSP, art and code are original.
