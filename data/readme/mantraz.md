# Mantraz

![Mantraz](docs/screenshots/mantraz.png)

A desk delay to play with your hands, for standalone Akai MPCs (and Knob FX on the MPC Sample): tape or digital echoes, a 24 dB synth filter and a valve. Turn the time and the
tape bends in pitch. Push Feedback past 100 % and it feeds itself without running away. Hold keeps a loop for ever, Send throws single hits into it. Sister of Vesperz. Our own code
and artwork; modelled on a desktop delay unit.

**Status: 0.1.0, first public release (2026-12-28). Tested on the MPC Key 61 (MPC OS 3.11.0.12).**

## Install

Copy the folder `GreasyCratez - VST - Mantraz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later** and External plugins switched on (Preferences >
Enhancements (Beta) > Enable Enhancements and External Plugin Support).

**MPC Sample:** Mantraz runs as Knob FX (firmware v1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support), installed through the MPC Sample's microSD
card in SD Card Access mode.

## Controls

**MANTRA**, the panel:

| Control | What it does |
|---|---|
| Delay Time | Sync on: divides or multiplies the note, / 8 to x 8; 12 o'clock is the note itself. Sync Free: 3 ms to 5 s |
| Sync | The note: Free, 1/32 to 2 Bars, with triplets and dots |
| Tap | Tap twice or more: sets the time and turns Sync to Free |
| Feedback | 0 to 110 %. Above 100 % the echoes feed themselves |
| Delay Mode | TAPE and TAPE P-P (ping-pong): the pitch bends when the time moves. DIGITAL and DIGITAL P-P: it does not. VINTAGE: like Tape, dirtier the longer the time. DELAY OFF: filter and valve only |
| Hold | Lit = the loop stays for ever, new sound stays out of it |
| Send | Lit = your sound goes into the delay. Off: only the echoes go on. Press it for single hits |
| In Level | -24 to +24 dB into the delay, with a soft clip. The red lamp shows it |
| VCF Cutoff, Resonance, VCF Mode | 24 dB filter: Bypass, Low, Band, High. At full Resonance it whistles by itself |
| Route | Where the filter sits. After: behind the echoes. In Loop: every echo is filtered again. Loop Only: the first echo is clean |
| Drive | The valve, on the echoes and on the dry sound. The tube on the panel glows with it |
| Dry/Wet, Volume | Balance and output level |
| BYPASS | Lit = your sound, untouched |

**MOTION**: one LFO for the time and one for the filter (Rate, 9 waves, Depth, and Cross: the other LFO changes its speed or its depth), the digital dirt (Bits, Sample Hz, Noise,
Rate Mod), Width, Duck, Low Cut and the Input clip (SOFT or CLEAN). The **16 keys** pick the echo note: play them while something repeats.

**BENT** (nothing here works until BEND is up): Sag (a flat battery), Skip (the head loses its place), Crackle, Clock (the memory runs too slowly), Howl (it sings by itself), Ghost
(echoes backwards), Wire (NORM / CROSS / OCT).

## Pages and Q-Links (columns)

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| MANTRA | Delay Time, Feedback, Delay Mode, Tap | Dry/Wet, In Level, Sync, Hold | Resonance, Volume, Route, Send | VCF Cutoff, Drive, VCF Mode, Bypass |
| MOTION | Time Rate, Wave, Depth, Cross | VCF Rate, Wave, Depth, Cross | Bits, Sample Hz, Noise, Rate Mod | Width, Duck, Low Cut, Input |
| BENT | Sag, Skip, Crackle, Clock | Howl, Ghost, Wire, Bend | | |

The 16 keys on MOTION are touch only; their parameter, Sync, has its Q-Link on MANTRA.

## Programs

First Bell, Dub Temple, Walking Meditation, Boom Bap Koan, Raked Sand, Warm Slap, Stone Doubler, Snare Throw, Vocal Lantern, Bamboo Pipe, Iron Bowl, Slow Chorus Robe,
Filter Only: Low, Filter Only: Acid, Valve Only, Sub Gong, Breathing Garden, Fluttering Prayer, Falling Pebbles, Tape Letter, Old Sampler, Broken Radio, Long Corridor,
Endless Sutra, Dub Siren, Two Bar Mirror, Triplet Monks, High Wind, Drum Room Hum, Send: Temple, Bent: Low Battery, Bent: Loose Head, Bent: Ghost Monk, Bent: Old Temple.

Send: Temple is fully wet, for a send or return track.

## MPC Sample (Knob FX)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Knob | Time | Feedback | Dry/Wet |
| SHIFT | Cutoff | Drive | Hold |

The rest cannot be reached on the MPC Sample.

## CPU

Measured on a Windows PC, not on an MPC: 1.1 % of one core for the dearest program (Bent: Ghost Monk). Memory: 8 MB for the tape.

## Good to know

- Echoes that pile up are held at the loudness of your playing. That is why 110 % Feedback is safe.
- A note longer than the tape (20 s) is halved until it fits, so it stays on the beat.
- Hold is exact while the time stands still. Moving the time under Hold in a Tape mode bends the pitch of the loop on the way, and each move can dull it a little.
- A project always opens without old echoes. Picking another program keeps them.

## Not in it

MIDI or CV control of the time (MPC effects receive no MIDI: Tap, Sync and the keys do it), user preset slots (save the MPC project or a preset instead).

## Changes

- **0.1.0** (2026-12-28): first public release.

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

MIT, (c) 2026 GreasyCratez. Fonts: Barlow Semi Condensed, Jura, Montserrat and Sedgwick Ave (SIL OFL 1.1, texts in `tools/fonts/`). No samples, no borrowed DSP code.
