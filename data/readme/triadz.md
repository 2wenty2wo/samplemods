# Triadz

![Triadz](docs/screenshots/triadz.png)

A three-voice diatonic pitch shifter and delay for Akai MPC standalone, by GreasyCratez. An effect: it also runs on the
MPC Sample as Knob FX. Original code, a recreation in spirit of a well-known three-voice harmonizer pedal; no maker name or logo is used.

## Controls

PEDAL and ALT show the same 3D pedal on a wooden table, on the left, with a control deck carrying the Q-Link columns on the right. ALT shows the pedal's ALT layer (hold ALT on the real pedal): the same pedal in graphite with the ALT knobs' print.
Pedal: Key (C..B or Chromatic), Micro Tune (three slightly detuned voices), Mix, Pitch 1 / 2 / 3 (-2 oct .. +2 oct, with diatonic steps in a key),
Tap, Engage (bypass), Mode (Series + Pitch Feedback, Series, Dual + Cross feedback, Dual).
ALT panel: Scale (major, minor, melodic minor, harmonic minor, double harmonic, lydian pentatonic, minor pentatonic), Correct / Glide,
Feedback, Time Division 1 / 2 / 3 (off, micro, 1/6 .. 1 of the tapped quarter note), Half Speed, Swell, Smoothing.
GLOBAL tab: Level, Kill Dry, Trails (repeats ring out in bypass), Sync MPC (follow MPC tempo), Glide, Tempo.
BENT tab: Wander, Bit Rot, Starve, Splice, Hum, Leak, Word, Bend (BENT GC-65).

Q-Link columns: PEDAL gives the knob columns (Key, Pitch 1), (Micro Tune, Pitch 2), (Mix, Pitch 3) and then the switch block (Tap, Mode, Engage); ALT gives (Scale, Division 1, Half Speed),
(Correct, Division 2, Swell), (Feedback, Division 3, Smoothing); GLOBAL gives (Level, Kill Dry, Trails), (Tempo, Sync MPC, Glide);
BENT gives (Wander, Bit Rot, Starve, Splice), (Leak, Hum, Word, Bend). 32 parameters, 20 programs.

## Knob FX (MPC Sample)

shortName `TRIADZ`.

| Knobs | Shift knobs |
|---|---|
| Pitch 1, Pitch 2, Mix | Pitch 3, Key, Feedbk |

Level and BENT are not mappable. Init (program 0) is C major, a third up, a fifth up and an octave up in Series mode, Mix 46 %,
Feedback 31 %, so it plays with only the six knobs; the other parameters keep their defaults (Trails, Glide and Engage on).

## Programs

20: Init, Sequenced Harmony, Pitch Echo Spiral, Micro Chorus, Triplet Hard Tune, Stereo Octaves, Whammy Sweep, Pentatonic Run,
Arcade Spiral, Glide Mirrors, Swell Pad, Minor Thirds, Double Harmonic, Fifths Wall, Dark Cellar, Lydian Sparkle and four Bent programs.
They replace the real pedal's 16 presets (which are not copied).

## CPU and memory

Measured offline on a PC: everything on (three voices, tracker, pitch feedback, correction, swell) 0.47 % of one core; Init 0.47 %
(the tracker runs); host_sim average 0.59 % of a 128-frame block. About 0.85 MB of memory per instance. The MPC's ARM core will be
several times slower: not measured there.

## Not implemented

Note hard-tune and expression morphing are not implemented, because effects get no MIDI on the MPC (they are MIDI-driven on the real
pedal). There is no preset hold. The 16 presets are replaced by our own programs. The CC tables for intervals, scales and divisions
follow the manual by our reading; micro range, correction strengths, glide time and swell time are our readings, since the manual
gives no numbers (docs/DESIGN.md). Nothing was compared against a real pedal. No capture or IR is used.

## Status

Tested on the MPC Key 61 (MPC OS 3.10.1.12), 2026-12-10.

0.2.0 (2026-12-14): skin only, built and checked offline (DSP tests, validator 0 errors / 0 warnings, host_sim PASS, preset check PASS); tested on the MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-17. The pedal is a rendered 3D object on a wooden table with a control deck beside it (see Changes).

0.1.2 (2026-12-10): skin only: a bypass lamp added beside the wordmark (the face had no on/off light), and the status LEDs glow when on and stay dark when off, so a footswitch's state reads at a glance (`tools/led_glow.py`).

## Requirements

MPC OS 3.10.1 or later, with External plugins enabled (Preferences > Enhancements (Beta) > Enable
Enhancements and External Plugin Support). It also runs on the MPC Sample as Knob FX (firmware 1.4.0 or
later; MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support; install through the microSD card in
SD Card Access mode).

## Contact

Found a bug? Open an issue here with the plugin version, your MPC model and MPC OS version.
Anything else: [support@greasy.wtf](mailto:support@greasy.wtf). New releases and announcements:
[Discord](https://greasy.wtf/discord). Made something with it? We love being tagged:
[X @GreasyCratez](https://x.com/GreasyCratez) · [Instagram @greasy.wtf](https://instagram.com/greasy.wtf),
or post it in #show-and-tell on [Discord](https://greasy.wtf/discord).
All GreasyCratez plugins: [greasy.wtf/cratez](https://greasy.wtf/cratez) and [mpcplug.com](https://mpcplug.com).
The plugins are free. [Leave a tip](https://ko-fi.com/greazy).

## Licence

MIT licence. Copyright (c) 2026 GreasyCratez. No third-party DSP code; Jura, Barlow Semi Condensed, Montserrat and Sedgwick Ave (OFL)
are used for the skin art (licences in tools/fonts).

## Changes

* **0.2.0** (2026-12-14): Skin only. A new 3D skin (the route of Howlz 0.2.0): the pedal is a path-traced model of a brushed aluminium box with six spun-metal knobs, two chrome footswitches and amber lamps, standing on a warm plank table, with the Greasy.wtf mark on the face. ALT shows the same pedal in graphite with its ALT print and three lamp keys; the pointers, the DUAL / SERIES lamps, the mode window, the bypass lamp and both footswitches are live on the pedal. A control deck on the right carries the Q-Link columns in the same order as before (`skins/Q-Links.json` is byte-identical); GLOBAL gets the table, a notes card and a delay-mode card. BENT is unchanged. Sound, parameters and presets unchanged. On the ALT print the SCALE ring is numbered 1 to 7 (the deck card says which is which) because the names do not fit left of that knob.
* **0.1.3** (2026-12-12): picking a preset in the MPC's PRESET menu now moves the knobs on the screen to the preset's values. Before, the sound changed but the knobs kept showing the old settings. Sound and parameters unchanged.
* **0.1.2** (2026-12-10): Skin only: a bypass lamp beside the wordmark, and status LEDs that glow when on. First public release.
* **0.1.1** (2026-12-10): The three voices are in tune on steady notes: a new shifter that splices by correlation replaces the
  two-tap one, which was off by up to 34 cents (-12 st on 147 Hz). Now within 5 cents on 147 / 220 / 330 Hz sines from -24 to +24.
* **0.1.0** (2026-12-09): First build: three tracked shifter voices, four delay modes, ALT layer on the front, GLOBAL and BENT pages, 20 programs.
