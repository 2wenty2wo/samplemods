# Drop Zone

**An ear-candy fill and drop machine for Akai MPC standalone.** It has a nine-slot sample kit (perc rolls, risers, ear candy, two impacts and a cymbal), synth risers, sweeps, stutters, drawable Gate / Repeat / Glitch ramps, drop gaps, echo throws, thunder reverb and your own echoed shouts, with a laser-warehouse GUI.

![Drop Zone](images/drop_zone.png)

## Download

### Drop Zone 1.2.0: one zip per platform

| File | For |
|---|---|
| [Drop-Zone-1.2.0-MPC-Gen1.zip](releases/Drop-Zone-1.2.0-MPC-Gen1.zip) | MPC standalone, 32-bit models (Live, Live II, One, X, Key 61, Force) |
| [Drop-Zone-1.2.0-MPC-Gen2.zip](releases/Drop-Zone-1.2.0-MPC-Gen2.zip) | MPC standalone, 64-bit models (Live 3, One gen2 and newer) |
| [Drop-Zone-1.2.0-Windows-VST3.zip](releases/Drop-Zone-1.2.0-Windows-VST3.zip) | Windows 64-bit DAWs, VST3 |
| [Drop-Zone-1.2.0-Windows-CLAP.zip](releases/Drop-Zone-1.2.0-Windows-CLAP.zip) | Windows 64-bit DAWs, CLAP |

Each zip has an INSTALL.txt. Not sure which MPC zip you need? Install from the ECHOSCAPE Plugin Store, which works on every model.
The Windows versions open the plugin's own MPC touch-screen skin in their window (75% to 200% size): drag knobs (Shift for fine moves), double-click to reset, right-click a stepped control for its list of values.

## Demos

All demos are 9 bars at 128 BPM on a synthetic test drum loop, with two builds and drops each. They use no shouts.

- 1.2 sample kit (starter WAVs): [Full Kit Drop](demos/DropZone-1.2-demo-Full-Kit-Drop.mp3) · [Thunder Drop](demos/DropZone-1.2-demo-Thunder-Drop-Kit.mp3) · [Metal Slam Drop](demos/DropZone-1.2-demo-Metal-Slam-Drop.mp3) · [Chip Rush](demos/DropZone-1.2-demo-Chip-Rush.mp3) · [Glitch Storm](demos/DropZone-1.2-demo-Glitch-Storm.mp3)
- 1.0 synth engine: [Mainstage Build](demos/DropZone-1.0-demo-Mainstage-Build.mp3) · [Brostep Switches](demos/DropZone-1.0-demo-Brostep-Switches.mp3) · [Chip Sparkle Drop](demos/DropZone-1.0-demo-Chip-Sparkle-Drop.mp3) · [Future Bass Wash](demos/DropZone-1.0-demo-Future-Bass-Wash.mp3)

## Screenshots

**Perc: two roll slots**

![Perc: two roll slots](images/perc.png)

**Risers: density, swell, bright, rise**

![Risers: density, swell, bright, rise](images/risers.png)

**Ear Candy: two pattern slots**

![Ear Candy: two pattern slots](images/ear_candy.png)

**Impacts: lowpass, sub, drive, reverse in, offset, thunder**

![Impacts: lowpass, sub, drive, reverse in, offset, thunder](images/impacts.png)

**Cymbal, thunder and synth impact**

![Cymbal, thunder and synth impact](images/cymbal.png)

**Rise: synth risers, snare roll, swell, endless riser**

![Rise: synth risers, snare roll, swell, endless riser](images/rise.png)

**Drop: synth impact, sub drop, gap and throw**

![Drop: synth impact, sub drop, gap and throw](images/drop.png)

**Candy: laser zaps and chip arp**

![Candy: laser zaps and chip arp](images/candy.png)

**Shouts: your own vocal one-shots**

![Shouts: your own vocal one-shots](images/shouts.png)

**Space: echo, reverb, width**

![Space: echo, reverb, width](images/space.png)

**Sweep: filter, duck, wash**

![Sweep: filter, duck, wash](images/sweep.png)

**Chop: stutter, switches, tape stop**

![Chop: stutter, switches, tape stop](images/chop.png)

**Gate: draw Volume / Intensity / Pitch**

![Gate: draw Volume / Intensity / Pitch](images/gate.png)

**Repeat: beat repeats with drawn lanes**

![Repeat: beat repeats with drawn lanes](images/repeat.png)

**Glitch: chops and crush with drawn lanes**

![Glitch: chops and crush with drawn lanes](images/glitch.png)

## Details

An ear-candy fill and drop machine for the Akai MPC, with a laser-warehouse GUI. Put it on a track
or a bus. Over the last bars of every phrase it builds tension and then hits a drop. It adds its own
sounds and processes the track you insert it on, all locked to the MPC's tempo.

**The build:**
- noise riser, supersaw riser, an accelerating snare roll and a reverse swell
- filter sweeps, build ducking and reverb wash on your track
- stutters that speed up and rise in pitch, and quick switches (mute, reverse, repeat, octave down, 4x roll)
- a tape stop

**The drop:**
- a gap of silence before the drop, and an echo throw of the track's last moment
- impact, sub drop and downlifter
- laser zaps and a chiptune pulse arp, in your key
- your own vocal shouts, pitched, chopped ("h-h-hey") and echoed

**New in 1.2: the sample kit.** There are nine slots, each loading a WAV from its own folder:

| Slots | Folder | What they do |
| --- | --- | --- |
| **Perc 1 / Perc 2** | `Percussion` | Rolls into the drop. **Roll Start** sets the first speed, **Density** how many times the hits speed up (up to 1/32), **Rise** the pitch climb, **Where** how long the roll is. Hits get louder as they go. |
| **Riser 1 / Riser 2** | `Risers` | Play over the build. **Density** stacks up to 4 detuned, panned copies, **Swell** sets the volume curve, **Bright** opens a filter, **Rise** sets the pitch climb, **Verb** sends to the reverb. |
| **Candy 1 / Candy 2** | `Candy` | Ear candy on a grid. **Rate** and **Where** (last bar, last 2 beats, whole build or after the drop), **Chance** per step, and **Spread** for random pitch snapped to the Key / Scale. |
| **Impact 1 / Impact 2 / Cymbal** | `Impacts`, `Cymbals` | Fire together on the drop. Each has **Lowpass**, **Sub** (a subharmonic, octave-down generator), **Drive**, **Echo**, **Verb**, **Thunder**, **Reverse In** (the WAV backwards into the drop) and **Offset** (late by 1/32, 1/16 or 1/8 for flams). |

Every slot also has **Level**, **Pitch**, **Echo**, **Verb** and a **Mode**:
- **One-Shot:** plays at its natural speed and is retriggered by the slot's pattern.
- **Loop:** sped up or slowed down so the loop spans a whole number of beats at the MPC tempo. **Loop Len** set to **Auto** picks the nearest 1/2 to 32 beats, or you can choose 1, 2, 4, 8 or 16 beats.
  - Perc in Loop mode chops the loop on every roll hit.
  - Candy in Loop mode plays the loop with steps gated on and off by Chance.
  - Impacts in Loop mode ring for a bar.

The folders sit inside **`DropZone_Samples`** on your drive: `Percussion`, `Risers`, `Candy`, `Impacts` and `Cymbals`.
- A slot's browser lists only its own folder.
- If that folder doesn't exist, it lists every WAV.
- Sub-folders inside a category work too.

Every slot starts at Level 0 (off), so older presets keep their sound. **22 starter WAVs** are built
in, all synthesized for Drop Zone:
- **Percussion:** Snare Crack, Clap Stack, Tom Drop, Rim Tick, Perc Loop 1 Bar.
- **Risers:** White Noise, Supersaw, Reverse Cymbal, Laser Sweep.
- **Candy:** Glass Ping, Bubble Pop, Chip Blip, Laser Pew, Chip Arp Rise, Chip Arp Loop.
- **Impacts:** Boom Thunder, Metal Slam, Cinematic Hit, Shatter Burst.
- **Cymbals:** Crash Bright, Crash Dark, Splash.

**New in 1.1:**
- **Your own WAVs.** (In 1.2 the kit replaces this; the 1.1 FX Sample and Impact Sample still
  work in saved projects, but they're no longer on the pages.) The **FX Sample** played over the
  build in one of three modes:
  - **End at Drop:** plays at its own speed and ends where the gap starts.
  - **Fit to Build:** stretched (varispeed) to fill the build.
  - **Loop:** repeats until the gap.

  You can also pitch it, add a pitch rise over the build, and send it to the echo.
- **Impact designer.** The drop hit can be the synth impact, your own WAV, or both. It has:
  - **Thunder:** a huge, dark reverb with a pre-delay.
  - **Impact Echo:** sends the hit into the echo.
  - **Reverse Lead-in:** your impact played backwards so it sucks into the drop.
- **Ramp FX you draw.** Three FX run on the track (or on the whole mix), each with 16-step
  **Volume**, **Intensity** and **Pitch** lanes. Drag the bars or pick a shape: ramp up/down, exp,
  S-curve, saw, steps, triangle or random.
  - **Gate:** rhythmic gate. Intensity sets the rate, from 1/4 to 1/64.
  - **Repeat:** beat repeats. Intensity sets the slice, from 1/8 to 1/128; Pitch sets the
    varispeed.
  - **Glitch:** reverse, roll and drop-out chops plus bit crush. Pitch shifts it.
- **Endless Riser.** A Shepard-tone rise that seems to climb forever, plus **Width** for
  everything Drop Zone generates.
- **New programs.** 1.2 rebuilt them on the kit: Thunder Drop (Kit), Gate Ramp Build, Glitch
  Storm, Endless Lift, Metal Slam Drop, Chip Rush, plus Full Kit Drop, which uses all nine slots.

All sounds are synthesized in the plugin, except the WAVs you load. Drop Zone ships no vocals: you load your own shouts.

## How the timeline works

- **Phrase** (4 / 8 / 16 / 32 bars): a drop lands on bar 1 of every phrase.
- **Build** (1/2 to 8 bars): how long the build before each drop lasts.
- **Trigger** has three modes:
  - **Phrase:** follows the MPC transport.
  - **Manual:** waits for **FIRE**. Map FIRE to a Q-Link or automate it. The build starts on the next
    bar, and the drop lands Build bars later.
  - **Free:** keeps running at the MPC tempo even while the transport is stopped.
- **Hype** scales the whole build: riser levels, sweep depth, duck, stutter pitch and switch density.
- The **build meter** at the bottom of every page fills up as the drop gets closer. The DROP lamp
  lights for the first bar after the drop.

## Pages

| Key | Page | What's on it |
| --- | --- | --- |
| F1 | DROP ZONE | Trigger, Phrase, Build, Hype · Key, Scale, Seed · Candy Level, FX Mix, Volume, Verb · FIRE |
| F1 | PERC | Perc 1 + Perc 2: WAV, level, mode, loop length, pitch, echo, verb · roll start, density, rise, where |
| F1 | RISERS | Riser 1 + Riser 2: sound controls · density, swell, rise, bright |
| F2 | RISE | Noise riser, saw riser, snare roll, reverse swell + endless riser |
| F2 | DROP | Impact, sub drop (glide down), downlifter, gap, throw and tape stop |
| F2 | CANDY | Laser zaps, chip arp (chord, rate, octaves, pattern, where) |
| F2 | EAR CANDY | Candy 1 + Candy 2: sound controls · rate, where, chance, pitch spread |
| F3 | SHOUTS | Shout A (before the drop) and Shout B (on the drop): sample, level, pitch, when · chop, echo, rescan |
| F3 | SPACE | Ping-pong echo, reverb, echo sends |
| F3 | IMPACTS | Impact 1 + Impact 2: sound controls · lowpass, sub, drive, reverse in, offset, thunder |
| F3 | CYMBAL | Cymbal (same controls) · thunder size · synth impact |
| F4 | SWEEP | Filter sweep (HP rise / LP close / BP), duck, wash, gap, throw |
| F4 | CHOP | Stutter, quick switches, tape stop |
| F4 | GATE / REPEAT / GLITCH | 16-step Volume, Intensity and Pitch lanes with shape pickers · on, mix, ramp region, apply to |

Notes on the track FX:
- When regions overlap, tape stop wins over stutter, and stutter wins over switches.
- The **Seed** picks which switch moves happen. The same seed always gives the same chops.
- **FX Mix** controls only the track processing. **Candy Level** controls everything Drop Zone
  generates.

## Built-in programs

Mainstage Build · Laser Warehouse · Chip Sparkle Drop · Brostep Switches · Electro House Classic ·
Hyper Glitch Fill · Future Bass Wash · Echo Throw Gap · Sub Quake · Manual Fire (1 Bar) ·
Thunder Drop (Samples) · Gate Ramp Build · Glitch Storm · Endless Lift · Metal Slam Drop · Chip Rush

The sample-kit programs pick starter WAVs by their position inside each category folder. If you
add your own WAVs to those folders, a program may pick a different file, so choose the WAV again.

## Honest notes

- It assumes 4/4.
- The gap is limited to half the build length.
- The echo throw's level follows Candy Level as well as Echo Throw.
- Ramp lanes span the **Ramp Region**, which ends where the gap starts.
- The ramp chain runs Repeat, then Glitch, then Gate. Pitch on Gate and Glitch uses a
  delay-line pitch shifter, which sounds grainy at big shifts; Repeat changes pitch by speeding
  up or slowing down.
- WAVs are trimmed and normalised on load: perc, riser and candy WAVs to 30 s, impacts and cymbals
  to 12 s, shouts to 6 s.
- Loop mode keeps a loop in time by changing its speed, so a loop recorded at a very different tempo
  also changes pitch. In Loop mode the slot's Pitch control is ignored.
- Projects remember shouts and samples by file name, so a project
  still finds the same vocal after you add more files.
- CPU: about 0.3% of a desktop core in the test host. On the MPC, expect a few percent per instance
  during a build and less when idle.

## Requirements

- MPC OS 3.10.1 or newer.
- On the MPC, go to **Preferences → Enhancements (Beta)** and turn on **Enable Enhancements** and
  **External Plugin Support**.
- On the **MPC Sample**, it runs as a Knob FX: firmware v1.4.0+, then **MIDI Config → Dev
  Enhancements (Beta) → Custom Plug-In Support**.
- **Your WAVs:** make a `DropZone_Samples` folder at the root of your drive, with `Percussion`,
  `Risers`, `Candy`, `Impacts` and `Cymbals` folders inside it. Shouts go in `DropZone_Shouts`.

## Building from source

These are plugins for Akai's MPC plugin builder SDK.

1. Copy this repository's contents into `plugins/Drop Zone/` inside the SDK.
2. Build with `python3 tools/build.py "plugins/Drop Zone"`.
3. Package with `python3 tools/package.py "plugins/Drop Zone"`.

The skin is generated by `tools/make_skin.py`, and `tools/preview.py` renders the mock-ups in
`images/`. `tools/render.cpp` is a desktop harness for offline renders. The starter WAVs in
`Content/Samples` were synthesized for Drop Zone.

## About

Made by **ECHOSCAPE**: [thumpermusic.us](https://www.thumpermusic.us/)

Akai and MPC are trademarks of inMusic Brands. Drop Zone is an independent plugin and isn't affiliated with or endorsed by inMusic.

## Support ECHOSCAPE

If you enjoy this, you can support ECHOSCAPE and find more music and plugins here:

- **Bandcamp:** [thumper1.bandcamp.com](https://thumper1.bandcamp.com/)
- **Ko-fi:** [ko-fi.com/jamiestarrmusic](https://ko-fi.com/jamiestarrmusic)
