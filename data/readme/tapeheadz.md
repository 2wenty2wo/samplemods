# Tapeheadz

![Tapeheadz](docs/screenshots/tapeheadz.png)

A three-head tape echo with a spring tank for standalone Akai MPCs (and Knob FX on the MPC Sample): a loop of tape, a
motor with weight, twelve modes, and keys to twist it, stop it and keep it going round. Modelled as a machine, with
our own code and artwork.

**Status: 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12).**

## Install

Copy the folder `GreasyCratez - VST - Tapeheadz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1
or later** and External plugins switched on (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support).

**MPC Sample:** Tapeheadz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom
Plug-In Support), installed through the MPC Sample's microSD card in SD Card Access mode.

## Controls

**ECHO**, the machine:

| Control | What it does |
|---|---|
| Repeat Rate | Motor speed. Right = faster tape = shorter echoes. What is already on the tape bends with it |
| Intensity | How much of the echo is recorded again. One head starts to sing by itself near 79 %, several heads earlier |
| Echo Volume | Left: your sound only. Middle: both. Right: mostly echo |
| Mode Selector | 1 to 4: heads 1, 2, 3, 2+3. 5 to 11: 1, 2, 3, 1+2, 2+3, 1+3, all three, with the springs. Last place: springs only |
| Bass, Treble | Tone of the echoes. A third of it works inside the loop, so it steers a runaway |
| Reverb | The springs (modes 5 to 11 and SPRING) |
| Drive | Level into the tape: clean, warm, squashed. The echo's loudness is evened out |
| TWIST | While held: motor and Intensity swell together (Twist Amount sets how far, up or down) |
| STOP | While held: the brake. The tape slows to silence, let go and it winds up again |
| CANCEL | Nothing reaches the tape: the echoes on it play out once and are gone. Stops any runaway |
| SOUND ON SOUND | The erase head is off: every pass of the loop adds a layer |
| Age, Wow, Duck | Worn tape; slow pitch drift; your playing pushes the echoes down |
| NORMAL / ECHO | ECHO = echoes only, no dry sound (for a send) |
| H / M / L | Output level: 0, -6, -12 dB |
| POWER | Engage. Off = your signal, untouched |

The meter shows the level going on to the tape, PEAK when it hits the tape hard. The lamps show which heads play.

**HEADS**: level and pan of each head, Spread, Tracks (Mono / Stereo tape); Sync, Division, Sync Head (the head that
lands on the beat), Range (Normal, Long x2, Loop x4); Spacing (Real 1 : 1.9 : 2.75, Even 1 : 2 : 3), Level, Output, Engage.
With Sync on, Repeat Rate becomes a varispeed: straight in the middle, an octave either way.

**DECK**: Tape Age, Wow, Flutter, Splice (the join comes round once per loop); Hiss, Motor (Light to Heavy), Twist Amount, Keys (Hold /
Latch); Loop (1, 2, 4, 8 bars or the full tape, for Sound on Sound), Erase (how much each pass takes away), Ducking,
Chorus; Tail and Echo Feed of the springs, Dry.

**BENT** (all off until BEND is up): Thumb (drags the tape), Crease (dropouts), Low Bias (gritty), Chatter (sticking
capstan), Motor FM (the echo moves the motor), Boot (kicks the springs), Head Wires (STOCK / FLIP / BACK), BEND.

**Loud:** a runaway fills the tape. It is held under -2 dBFS peak, but that is still far louder than most sounds.
The Boot bend kicks the springs whether you play or not, so "Bent: Kicked Case" is much louder than a very quiet input.

## Pages and Q-Links (Key 61, columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| ECHO | Repeat Rate, Intensity, Echo Volume, Mode | Bass, Treble, Reverb, Drive | Twist, Stop, Cancel, Sound on Sound | |
| HEADS | Head 1, 2, 3, Spread | Pan 1, 2, 3, Tracks | Sync, Division, Sync Head, Range | Spacing, Level, Output, Engage |
| DECK | Age, Wow, Flutter, Splice | Hiss, Motor, Twist Amount, Keys | Loop, Erase, Ducking, Chorus | Tail, Echo Feed, Dry |
| BENT | Thumb, Crease, Low Bias, Chatter | Motor FM, Boot, Head Wires, Bend | | |

A Q-Link knob turns Twist and Stop on and off; only a finger on the key lets go by itself (Keys = Hold).

## Programs

Init, Dub Siren Chamber, Slapback Parlor, Tape Choir, Lo-Fi Drum Room, Endless Pad, Dotted Eighths, Galloping Heads, Rubber
Reggae, Ducked Vocal Throw, Spring Only, Splash Tank Dub, Worn Out Tape, Two Bar Layers, Stereo Sound Field, Edge of Howl,
Slow Motor Bend, Bright Chorus Keys, Bent: Thumb on the Reel, Bent: Backwards Room, Bent: Creased Radio, Bent: Kicked
Case, Bent: Motor Growl.

## MPC Sample Knob FX

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knobs | Repeat Rate | Intensity | Echo Volume |
| Shift | Mode | Reverb | Treble |

With nothing else to set it starts as **Init**: mode 5 (head 1 and springs), a 111 ms echo with a few repeats, half dry
and half echo, engaged. The keys, Sync and the other pages cannot be reached there.

## CPU and memory

Measured on a Windows PC, not on an MPC: 0.9 to 1.8 % of one core for Init and 1.1 to 2.9 % (it varied with what else the PC was doing) with everything on (three heads, stereo
tape, chorus, all bends). The tape is 8.4 MB of memory per instance, allocated when the plugin loads.

## Not implemented / our reading

Print-through, the machine's two separate microphone inputs and the reversing polarity of its outputs are not modelled.
The tank has two springs (the original's has three). Head times and tone figures are our reading; not
compared by ear with a real unit. That TWIST and STOP let go when the finger lifts has not been
tried on an MPC; if they do not, set Keys to Latch.

## Build

    python tools/build_all.py                      tests, skin, native + arm32 + arm64, host_sim, zip
    python tools/stomp3d/bake.py [--page=heads|deck]   re-bake a 3D page (needs Blender)
    build/host_test.exe demos                      six demo files in build/demos/ (after build_all)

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

MIT, (c) 2026 GreasyCratez. See `LICENSE`. Fonts: Barlow Semi Condensed, Montserrat and Sedgwick Ave (SIL OFL, texts in `tools/fonts/`).
