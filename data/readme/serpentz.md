# Serpentz

![Serpentz](docs/screenshots/serpentz.png)

A wavetable-and-twist polysynth for Akai MPC standalone, by GreasyCratez, that is two things at once:

- **Inside**: a synth of its own. Three oscillators, four Twists, ring, noise, two filters, two envelopes, two LFOs.
- **Hardware**: a panel for the matching hardware synth on the MPC's USB or 5-pin port. The same knobs send the synth's own numbers, and the
  synth's knobs move the plugin.

The keys at the top right of every page (**SOUND**) pick Inside, Hardware or Both. Serpentz works with that synth; it is not made, checked or approved by its maker.

> **Version 0.2.1 is unfinished. The plugin is tested on an MPC Key 61 (MPC OS 3.11.0.12); the link has never been tried with a real
> synth.** Everything about the link is tested against a make-believe synth on a computer.

![The MAIN page](docs/skin-preview/01-MAIN.png)

On MAIN the first screen shows the wave that is heard, the second the waves, Twists and filters of the patch. **Signal path** is a display too: each box lights up with
the volume, Dry/Wet, cutoff or level of that part. It shows; it is not touched. The panel is drawn for this plugin: no logo, name or picture of the maker is on it.

## What works (in tests on a computer)

- 1,139 parameters in their final order; 1,038 of them have a number on the synth. 32 pages under six function keys, controls in columns for the Q-Links.
- Inside: 219 waves of our own plus silence, WaveScan through eight slots, eight Twist modes with feedback, 16 types of Filter 1, Filter 2 with
  Morph, Env 1 and 2, LFO 1 and 2 with steps, glide, vibrato, unison (Density), analog feel, stereo width, 30 programs.
- Link: every single change both ways, notes, wheel, pedal, pressure, bend, MIDI clock, PULL (the synth's stored patch into the plugin),
  PUSH (the plugin into slot H128), SEND EDITS, recall with the project, PANIC.

## What is not there yet

- Playing only on the hardware, silent in the inside engine: Env 3 to 5, LFO 3 to 5, the modulation matrix, macros, arpeggiator, effects, scales,
  voice modulation, warm and snap. Their pages begin with **HW** and say SYNTH ONLY.
- MPE sound.
- The effects' own five values are shown as plain numbers. The mixer's names and the matrix show our own words for things.

## Twists

The two Twists on Osc 1 follow each other, and so do the two on Osc 2.

| Mode | What Depth does | Ratio | Window |
|---|---|---|---|
| FM | swings the read position by a sine, a triangle or another source | speed of the built-in sine or triangle | - |
| Swarm | spreads five copies | - | - |
| Sync | - | pitch of the restarts, against Sync Source | how softly it restarts |
| Pulse | squeezes the cycle toward its middle | - | - |
| Squeeze | moves the middle of the cycle | - | - |
| Warp | how far the eight Warp knobs bend the cycle | - | - |
| Overtones | level of what is above Ratio | first harmonic that is left | - |
| Phase Gap | distance of a second, inverted copy | - | - |

High up, FM and the bending modes hold back by themselves so that nothing folds back (tests: at least 60 dB down up to A6 with a saw and full
Depth). FM by a source that jumps, such as a saw, does fold back, and so do heavy feedback and Bits.

## Same patch, different sound

The parameters and their numbers are the synth's. The sound is ours: the waves, filters and curves were made from scratch, so in Both you hear
a layer and not a double. Only the first five waves (sine, triangle, tri-saw, saw, square) are the same shapes by definition. The read-out shows
our name and the synth's number. The curves for delay time and reverb time on the screen are approximate.

## Using it with the synth

1. Connect it by USB and switch on **SOUND: Hardware** or **Both**. With Inside, Serpentz sends nothing at all, ever.
2. On the synth, set parameter transmit and receive to **NRPN**, and Local Off if you also play its keys through the MPC.
3. LINK shows whether it was found, its firmware, and what it is doing. **Output** can be set to a 5-pin port instead of USB.
4. **PULL** reads the *stored* patch of Bank and Patch, not unsaved changes on the synth. It replaces what is in the plugin.
5. Back up what is in **H128** first. **PUSH** writes the whole sound to slot **H128** (bank H, patch 128) and selects it. Serpentz overwrites that slot's working copy, so PUSH does
   nothing until you switch on **H128 Is Free**. It never sends the command that saves to the synth's flash memory: that is blocked at the one place where
   messages leave the plugin, and so is CC 120.
6. **Recall**: what a project does when it opens. *Off* sends nothing, *Edits* selects the patch and sends the changes you made to it, *Whole* does a PUSH.

Because of its many numbers, a whole new sound takes 3 to 4 seconds as single changes (`Pace: Slow` doubles that); PUSH took one to two in the tests.
PULL and PUSH also work over the 5-pin ports, only slower, and need both cables.

## Load

- **Voices: Auto** counts the work in a patch. Percent of one core of the development PC, 128-frame blocks:

| Patch | One voice | 8 voices | Auto on 32-bit MPCs | Auto on 64-bit MPCs |
|---|---|---|---|---|
| Init | 0.2 % | 1.8 % | 6 voices | 8 |
| WaveScan, FM, Pulse, three oscillators | 0.4 % | 3 % | 6 | 8 |
| the same with feedback | 0.8 % | 6 % | 4 | 8 |
| four Swarms, stereo, 8 Pole | 2.9 % | 23 % | 2 | 2 |
| the same with feedback (the worst) | 6.4 % | 51 % | 2 | 2 |

- An MPC is taken as 7 (64-bit) to 20 (32-bit) times slower; **that is a guess until somebody reads Load on the LINK page**. The worst
  patches will be too heavy for a 32-bit MPC even with two voices.
- With SOUND on Hardware the voices do not run.
- Waves take 16 MB of memory, once for all instances.

## Install

Needs MPC OS **3.10.1 or later**, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support switched on. Copy
`GreasyCratez - VST - Serpentz` into a folder named `VST2 Plugins` on a drive of the MPC. It is an instrument, so it does **not** run on the MPC Sample.

## Build and test

```
python plugins/Serpentz/tools/build_all.py        # skin, tile and plugin; in the SDK's folder
python plugins/Serpentz/tests/run_tests.py        # all tests; --fast without WSL, --cpu for the table above
```

`src/sz_map.h` and `ui.json` are generated: `tools/gen_map.py` (from `docs/midi-map.json`) and `tools/make_ui.py`. The tests take the bytes they
expect from `tests/expected.py`, which reads the map by itself.

## Credits and licence

Code, waves and programs are original, MIT (see LICENSE). The numbers in `docs/midi-map.json` come from the published MIDI tables of
open-source editors for the synth: Edisyn by Sean Luke (Apache-2.0) and one other (MIT). No code was copied from either.

## Changes

- 0.2.1: first public release.

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf) ·
[Reddit u/GreasyCratez](https://www.reddit.com/user/GreasyCratez/),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).
