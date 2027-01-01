# Formantz

![Formantz](docs/screenshots/formantz.png)

A four-part **FM + formant** synthesizer for Akai MPC standalones, by GreasyCratez, laid out like a late-90s formant /
FM rack synth: eight voiced and eight unvoiced operators a voice, 88 algorithms, eight spectral forms, formant
sequences that make a patch speak, a voice filter, three effect blocks and an EQ. The rack unit sits at the top of
every page; its menus are the sixteen LCD cells below, four to a Q-Link column.

All the code, programs and formant sequences are our own, written from public descriptions of how this kind of
synthesis works. It contains **no ROM data, no factory voices or sequences from any hardware, and no emulator code**
(see Sources).

## Requirements and install

- MPC OS 3.10.1 or later; turn on Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support.
- Copy `GreasyCratez - VST - Formantz` into a `VST2 Plugins` folder at the top of an MPC drive, then rescan or restart
  the MPC.
- It is an instrument, so it does **not** run on the MPC Sample.

## The rack

VOLUME, then the four performance knobs ATTACK, RELEASE, FORMANT and FM (what FORMANT and FM do is set per voice on
the FMT CTL and FM CTL pages). The LCD shows the page, the part and operator being edited, and the algorithm with its
diagram. PART 1–4 choose the part the pages edit; FLT ON and INS ON switch that part's filter and insertion effect.

## Pages

Press a function key again for its next page.

| Key | Pages |
|---|---|
| PERFORM | PLAY (knobs, part level / pan / sends, polyphony, tuning), PART (key and velocity windows, mono / poly, portamento, bend, shifts), TONE (per-part offsets: filter, envelopes, LFO, balance), MOD, FSEQ (formant sequence) |
| VOICE | COMMON (algorithm, feedback, voiced / unvoiced balance), LFO (two LFOs), PITCH EG, FMT CTL, FM CTL, CTL 5 (five routes each for the FORMANT and FM knobs) |
| OP | OP OSC (level, form, ratio or fixed Hz, skirt, bandwidth / resonance, key sync, sequence track), OP EG (level envelope with hold, frequency envelope), OP SCALE (level scaling, velocity, LFO and bias depths) |
| UNVOICED | U OSC, U EG, U SENS: the same for the operator's noise formant |
| FILTER | FILTER (six types, cutoff, resonance, key and velocity scaling, LFO depths), FLT EG |
| EFFECTS | REVERB (17 types), VARI (29 types), INSERT (41 types), EQ, CTRL A / CTRL B (eight controller sets) |

OP and UNVOICED pages edit the operator chosen with Edit Operator; all VOICE, OP, UNVOICED and FILTER pages edit the
part chosen with PART 1–4.

## Loading .syx files

Formantz reads the hardware's own system-exclusive files: **performances** and **voices** (`.syx` or `.sysex`).

**Six-operator FM files work too:** every voice of a 32-voice bank (or a single voice) is translated into a Formantz voice. All 32
algorithms are matched one to one. It sounds close, not identical: strong feedback is softer than on the original.

**Any folder:** on **PERFORM > SYX**, tap a drive, then folders, then a file, and press **LOAD** (or tap the file again). Its first
patch that can be heard loads. **UP** goes back one folder, **<** and **>** show the other names, and **Syx Patch** picks another patch. The folder below is only needed to have files on the **Syx File** knob.

**The plugin's own folder** works too: put the files in `Content/Banks`. They appear on the Syx File knob. Updating the plugin replaces that folder, so keep a copy of your files.

1. On an MPC drive (USB stick, SD card, SSD), make a folder named **`Formantz Voices`** at the top and put the files
   in it.
2. On PERFORM, open the **SYX** page. Turn **Syx File** to a file, then **Syx Patch** to a patch.
3. **P** = a performance: it replaces the four parts and the effects (Volume and tuning stay). **V** = one voice: it
   goes into the part chosen with PART 1-4 and starts from a clean sound: the other parts are switched off and the part
   settings, effects, formant sequence and controller sets go back to their starting values (Volume and tuning stay).
4. Added files? Turn Syx File back to Off and it looks again.

Save the MPC project (or a preset) to keep what you loaded; the file is not needed afterwards.

What does not come across: the hardware's effect knob settings (each effect type starts at Formantz's defaults),
controller sets and formant sequences. A performance part that uses one of the hardware's ROM voices is switched
off, because that voice is in no file. The reader follows the published data format; it has been tested with files
written to that format, not yet with a dump from a real unit.

## What it does

- **4 parts**, each with its own voice: layer or split them. Up to 32 notes (Polyphony, default 16).
- **8 voiced operators** with eight forms: sine, all 1 / all 2 (all harmonics), odd 1 / odd 2 (odd harmonics), res 1 /
  res 2 (a resonant group of harmonics) and formant (a vowel-like bell that stays at its frequency on every note).
  Any form can be a carrier or an FM modulator. **88 algorithms** with feedback.
- **8 unvoiced operators**: noise formants for breath, consonants, wind and metal, free or linked to their voiced partner.
- Per operator: level envelope with hold, frequency envelope, level scaling with four curves, velocity, time
  scaling, pitch / frequency / amplitude LFO depth, bias controls.
- **Formant sequences**: 28 built in (vowels, words, choirs, sweeps, rhythms). One drives up to 8 + 8 operators of a
  part, at its own speed, clocked to the MPC's tempo, or scratched by hand (mod wheel through a controller set).
- Voice filter: LPF 24 / 18 / 12, HPF, BPF, BEF with its own envelope.
- Two LFOs, pitch envelope, portamento, mono / poly, 8 controller sets from 14 sources to 30 destinations.
- Reverb, variation and insertion effects with eight knobs each (named on screen per type), 3-band + 2-shelf EQ.
- **65 programs**: 64 sounds and **Init** (last), one plain sine voice with no effects.
- MIDI: notes, velocity, pitch bend, mod wheel, channel and poly pressure, breath (CC 2), foot (CC 4), sustain,
  volume / expression, four assignable controls (CC 16–19), all notes off.

## Status

- Tested on an MPC Key 61 (MPC OS 3.11.0.12), 0.2.4 included. Not tried on other MPC models, 64-bit (Gen2) ones included.
- Also checked on a PC: the engine, effects and plugin tests, the SDK validator, the host simulator and the preset
  report check.

## What is not in it

- No import of the hardware's formant sequences, effect knob settings or controller sets.
- Envelope times, level steps, LFO depths and the algorithm routings follow published measurements, and
  `tests/dsp_test.cpp` checks them, but the sound has **not been compared by ear against any hardware**; expect it to be
  in the family, not a clone. The effects are our own designs.
- No MPE. No BENT page. Standalone MPCs only: no desktop (MPC software) build.
- 3,125 parameters: after a preset pick the plugin reports them to the MPC over about half a second.

## CPU and memory

Measured on a desktop PC (one core, 16 held notes): 0.5 % for one-operator voices up to about 4 % for eight formant
operators with noise; the effects add about 1 %. An MPC's ARM core is several times slower, so expect roughly 5–25 %
of one core for 16 notes depending on the program. Lower Polyphony if a heavy program crackles. The filter roughly
doubles a simple voice's cost. These figures are estimates: CPU use has not been measured on an MPC. Memory: about 8 MB.

## Building

```
python tools/build_all.py
```

runs the tests (`dsp_test`, `fx_test`, `plugin_test`, `syx_test`), draws the skin (`tools/make_skin.py`), builds native + arm32 +
arm64, and runs the validator, host simulator, preset report check and logo check. Put this folder in
`<MPC Plugin SDK>/plugins/`, or set `MPC_SDK`.

## Changes

- **0.2.6**: finds .syx files in a `Banks` folder in the plugin folder. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- **0.2.5**: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume.
- **0.2.4** (2026-12-30): picking a program is much lighter on the MPC: only the controls that moved are reported, and the
  effect memory is no longer wiped in one go. Meant to cure a reported freeze when changing presets. The panel pictures also
  take much less memory.
- **0.2.3** (2026-12-28): a loaded voice starts from a clean sound, so nothing of the old program is heard with it. New
  program **Init**.
- **0.2.2** (2026-12-28): loads six-operator FM voice banks and single voices (.syx / .sysex). The sound engine is unchanged.
- **0.2.1** (2026-12-27): a LOAD key on the SYX page. A performance that would be silent is not loaded, and the page says why;
  a voice loaded into a muted part can be heard again.
- **0.2.0** (2026-12-25): a file browser on the SYX page opens files from any folder on any drive.
- **0.2.0** (2026-12-25): loads the hardware's performance and voice files (.syx / .sysex).
- **0.1.0** (2026-12-20): first public release.

## Sources

- Fonts: SIL OFL (see `tools/fonts`).
- The windowed-sine formant method is the one described in expired US patent 5,610,354.
- Parameter lists and ranges: published manuals, and the parameter tables and algorithm chart of the open-source patch
  editor Edisyn (Apache-2.0); names, ranges and routing facts only.
- Level, envelope-time, LFO-depth and algorithm-routing figures: public reverse-engineering notes, used as
  measurements. No code or tables were copied from any GPL emulator, and no ROM is read or needed.
- Design notes: [docs/DESIGN.md](docs/DESIGN.md).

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

MIT (see [LICENSE](LICENSE)), Copyright (c) 2026 GreasyCratez. Not affiliated with or endorsed by the maker of any
synthesizer.
