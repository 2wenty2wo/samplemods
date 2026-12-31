# Loomz 0.1.0 · GreasyCratez

A granular and tape-buffer effect with **32 algorithms** for Akai MPC standalones. One second of sound is kept in a
ring, woven again by the chosen algorithm, tilted by an EQ and, if you like, fed back in.

![Loomz](docs/screenshots/loomz.png)

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

Needs MPC OS 3.10.1 or later with External plugins enabled (Preferences → Enhancements (Beta) → Enable Enhancements and
External Plugin Support). As an effect it also runs on the MPC Sample as Knob FX (firmware 1.4.0 or later; MIDI Config →
Dev Enhancements (Beta), then Custom Plug-In Support; install through the microSD card in SD Card Access mode).

## Controls

| Control | What it does |
|---|---|
| Algorithm | 1-32. The ring of dots shows 1-8 and the bank 1-4. ALGOS page: all 32 as buttons |
| P1, P2 | The two knobs of the algorithm; the deck names them and the value text shows units |
| Loop | Banks 1-2: how the ring records and keeps (silent, plays once, keeps longer, endless, frozen). Banks 3-4: the first of three knobs |
| Feed | Output back into the input |
| EQ | Tilt: left dark, noon flat, right thin |
| Mix, Volume | Volume: noon is unity, up to +16 dB (soft ceiling at about 0.9 full scale) |
| Step / Free | Snaps pitch knobs to fixed steps |
| Hold, Hold Mode | Left footswitch: endless loop, still writing or frozen |
| Engage | Right footswitch |
| Stereo, Sync, Clock, Duck, Low Cut, Level | Ours: side independence; ring length and repeats to MPC tempo; slower converter rate (longer, darker); ducking; low cut; output trim |

**Changing the buffer size destroys** the sound beyond the new length. **Changing the algorithm empties the ring.**

BENT page: Address, Stuck, Cross, Starve, Chatter, Float, Wire and a Bend switch (off = exactly the normal sound).

## MPC Sample Knob FX

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knob | Algo | P1 | Mix |
| Shift | P2 | Loop | Feed |

## How it differs from our others

- **Shufflez** cuts random fragments from several seconds of memory; Loomz has one second and 32 distinct readers of it.
- **Foxhole** grabs a grain and repeats it for a set time; Loomz's ring is always being rewritten unless held.
- **Mothz** is a four-channel granular looper played from pads; Loomz is a one-ring insert effect.
- **Frostz** freezes six seconds and plays loops from an XY pad; Loomz freezes one second and keeps the algorithm on it.

## Left out

Expression and CV, MIDI, programmable preset slots and alternate footswitch values, an extra loop
switch, momentary footswitch hold, impedance and pad circuitry, trails bypass. Effects on the MPC get no MIDI.

## Presets and CPU

37 programs: Init, one per algorithm, four bent. Measured offline on a busy PC: the dearest algorithm used 1.0 to 1.4 %
of one core. Not measured on an MPC.

## Build

`python tools/build_all.py` (skin, three targets, checks). The 3D face is baked with `python tools/stomp3d/bake.py`
(needs Blender); the result is in `tools/chassis/`.

Our own code and art. MIT, (c) 2026 GreasyCratez.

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
