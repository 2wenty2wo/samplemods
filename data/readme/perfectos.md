<h1 align="center"><img src="docs/images/readme/hero.png" alt="Perfect'OS: learn the MPC Sample, on the MPC Sample" width="100%"></h1>

<p align="center">
  <b>A learning-first groovebox OS for the Akai MPC Sample, built from the community's best open tools.</b>
</p>

<p align="center">
  <a href="docs/QUICKSTART.md">Quickstart</a> ·
  <a href="docs/cheat-sheet.md">Cheat sheet</a> ·
  <a href="docs/GUIDE.md">User guide</a> ·
  <a href="CHANGELOG-PERFECTOS.md">Changelog</a> ·
  <a href="#credits-and-licence">Credits</a>
</p>

<p align="center">
  <b>English</b> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.it.md">Italiano</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.nl.md">Nederlands</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.zh.md">中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a>
</p>

## Why Perfect'OS?

The MPC Sample community has built remarkable things: a complete 16-track
groovebox, plug-in hosts, stem separation, boot menus, free effects. But if
you have just unboxed your first MPC, all that power is hard to get into.

**Perfect'OS takes the community's tools and turns them into a tool for
learning.** It gathers open projects into one system, then adds what a
beginner needs: lessons that talk you through each gesture on the machine
itself, help on the screen, a rhythm game for your timing, and a way to turn
a song you love into a kit you can play.

Nothing is dumbed down. When you are ready, every advanced feature is there.

Perfect'OS is a fork of **Melodee by Kerem Kiliç (Ellic Studio)**, which
provides the groovebox it all stands on. It runs from the microSD card and
leaves the stock system alone: take the card's `autorun` files away and the
Akai app starts as before.

**What is on the card, ready to use:**

- **The spoken course**: 39 lessons in thirteen languages, a voice for each,
  and **HELP** on every page.
- **MPC Quest** by mattaereal: eight practice games on the machine, from
  timing and ear training to building a beat and chopping a sample.
- **Beat-Train** and **Song to Kit**: a rhythm game on the real pads, and a
  kit made from any song, with its stems.
- **Plug-ins, installed and free**: HS Effects by HenrySkillz D.S.B; SLIP and
  Orbit by Outside Audio; Rhythm Slicer by mattaereal; Loopsy by GreasyCratez;
  the Melodee Poly, PD and Chip synths; Neural Amp Modeler; MoonBass and
  TB-MPC-3-P-0 by hdslave; and the GeneralUser GS sound bank.
- **Melodee's groovebox**: 16 tracks, 41 effects, sampling, chopping, stems,
  a mixer and a song mode.

## Learn by doing

<table>
  <tr>
    <td width="33%"><img src="docs/images/readme/welcome.png" alt="The welcome screen: play the demo, first lesson, or make a kit"></td>
    <td width="33%"><img src="docs/images/readme/learn.png" alt="The Learn card, offered on an empty track"></td>
    <td width="33%"><img src="docs/images/readme/help.png" alt="The help for the Chop page, on the device"></td>
  </tr>
  <tr>
    <td><b>Three ways in.</b> On first start, play the demo, take the first lesson, or make a kit.</td>
    <td><b>Lessons on the device.</b> A voice explains each step and waits for you to do it.</td>
    <td><b>Help where you are.</b> Hold the encoder on a page to see what you can do there.</td>
  </tr>
</table>

The course has **nine modules and 39 short lessons**, about two hours in all.
It is written and spoken in **thirteen languages** (see
[Thirteen languages](#thirteen-languages)).

| | Module | What you learn |
| --- | --- | --- |
| 0 | Welcome | What an MPC is, and your first sounds |
| 1 | The machine | Pages, buttons, knobs, Shift and undo |
| 2 | Playing | Kits, velocity, banks and 16 Levels |
| 3 | Record | Tempo, a looping beat, timing and Step Edit |
| 4 | Build | Several tracks, a verse and a chorus, mutes |
| 5 | Sample | Load, trim, record and chop |
| 6 | Stems | Split a loop into drums, bass, music and vocals |
| 7 | Mixer | Levels, pan, reverb and live effects |
| 8 | Make a song | Arrange, save and export |

Each step has three levels: the **gesture** for those who know, the **why**
for those who don't, and, on some steps, a **going further** note on
**SHIFT**.

### MPC Quest: eight practice games on the machine

The last card on **LEARN** opens [MPC Quest](https://github.com/mattaereal/mpc-quest)
by mattaereal: timing, ear training, building a beat, chopping a sample and
more, with a score. Your project waits behind it, as you left it.
[How MPC Quest works](docs/guide/basics.md#mpc-quest)

### Thirteen languages

Perfect'OS speaks **English, French, German, Italian, Spanish, Portuguese,
Dutch, Polish, Ukrainian, Russian, Chinese, Japanese and Korean**. The first
time it starts, it asks for your language, each one written in its own words;
change it later with **B2** on **LEARN**, or in Settings > **SCREEN** >
**Language**. The web page has its own language list, with a flag for each.

| In your language | Still in English |
| --- | --- |
| The lessons and their voice, the first start, the course titles, **HELP** on every page, MPC Quest, the web page, the manual, the quickstart and the cheat sheet | The names on the MPC's own pages (Chop, Mixer, Song…) and their settings, like the buttons printed on the machine |

Each language has its own synthetic voice (see
[courses/VOICE.txt](courses/VOICE.txt)): Nina, a woman's voice trained for
Perfect'OS, in French, English, Dutch, Russian and Portuguese; Piper voices in
German, Italian, Spanish, Polish and Ukrainian; Kokoro in Chinese and Japanese;
Supertonic in Korean. Most translations have not yet been read by a native
speaker: if you find a mistake, please open an issue.
[courses/README.md](courses/README.md) explains how to correct a lesson or add
a language.

### Beat-Train: practise your timing

<img src="docs/images/readme/beat-train.png" alt="Beat-Train: coloured notes fall towards the pads' targets" width="100%">

Plug the MPC into a computer, open `http://perfectos.local`, and play a
song's drum part on the real pads. Start with the kick and snare only, then
add pads and difficulty as your accuracy goes up.
[How Beat-Train works](docs/guide/beat-train.md)

### Song to Kit: learn from the music you love

<img src="docs/images/readme/song-to-kit.png" alt="Song to Kit: a 16-pad kit and four stems made from one song" width="100%">

Give it a song. It separates the drums, bass, music and vocals, cuts the
drum hits into a 16-pad kit, and writes a Beat-Train chart to go with it. The
separation runs in your browser or on the MPC.

## A full groovebox underneath

<table>
  <tr>
    <td width="33%"><img src="docs/images/screens/chop.png" alt="Chop"><br><b>Chop</b>: up to 128 slices</td>
    <td width="33%"><img src="docs/images/screens/patterns.png" alt="Clips"><br><b>Clips</b>: 128 per track</td>
    <td width="33%"><img src="docs/images/screens/roll.png" alt="Piano roll"><br><b>Piano roll</b>: edit every note</td>
  </tr>
  <tr>
    <td><img src="docs/images/screens/stems.png" alt="Stems"><br><b>Stems</b>: separated on the MPC</td>
    <td><img src="docs/images/screens/mixer.png" alt="Mixer"><br><b>Mixer</b>: a strip for each track</td>
    <td><img src="docs/images/screens/song.png" alt="Song"><br><b>Song</b>: arrange and export</td>
  </tr>
  <tr>
    <td><img src="docs/images/screens/looper.png" alt="Looper"><br><b>Looper</b>: four synced loops</td>
    <td><img src="docs/images/screens/flexbeat.png" alt="Flex Beat"><br><b>Flex Beat</b>: effects on the pads</td>
    <td><img src="docs/images/screens/menugo.png" alt="The Menu"><br><b>Menu</b>: every place, laid out as the pads</td>
  </tr>
</table>

- **16 tracks**: drum kits, keygroups, plug-in instruments, MIDI and audio.
- **Sampling**: WAV, MP3, FLAC, Ogg Vorbis and AIFF; trim, chop, warp,
  resample and 16 Levels.
- **Sequencing**: steps, piano roll, parameter locks, ratchets, trig
  conditions, scenes and a song.
- **Plug-ins**: VST3, LV2, CLAP and VST2 built for ARM Linux, and Open MPC
  plug-ins. HS Effects and ten more come with the release (see
  [Plug-ins](docs/guide/plug-ins.md)).
- **Instruments**: SFZ, SoundFont, DecentSampler, EXS24, and MPC programs and
  expansions.
- **Effects**: 41 effects, a six-slot chain on every track, four sends and a
  master compressor.
- **Export**: a mixdown, stems, MIDI, an MPC 3 project or an Ableton Live Set.
- **Basic or Full**: a new install starts on **Basic**, with fewer pages.
  Switch to **Full** in Settings > **FEATURES** when you want the rest.

The [user guide](docs/GUIDE.md) covers every page.

## Built on the community's work

Perfect'OS exists because these people share theirs.

| Project | By | What it brings |
| --- | --- | --- |
| [Melodee](https://github.com/keremimo/melodee-sample) | Kerem Kiliç (Ellic Studio) | The groovebox: pages, sequencer, sampler, plug-in host |
| [sample-base](https://github.com/keremimo/sample-base) and [ellic-core](https://github.com/keremimo/ellic-core) | Kerem Kiliç (Ellic Studio) | The drivers and runtime; the audio engine and file formats |
| [HS Effects](https://github.com/Holla-Back-Entertainment/henryskillz-mpc-sample-mod-kit) | HenrySkillz D.S.B | Free studio effects, shipped with the release |
| [Spleeter](https://github.com/deezer/spleeter) and [SpleeterRT](https://github.com/james34602/SpleeterRT) | Deezer; James Fung | The model and the code behind stem separation |
| [Schwung Stems](https://github.com/charlesvestal/schwung-stems) | Charles Vestal | The idea of running Spleeter on a sampler |
| [SampleBoot](https://github.com/pxcm/SampleBoot) | pxcm | The boot menu Perfect'OS works with, to keep several systems on one card |
| [MPC Quest](https://github.com/mattaereal/mpc-quest) | mattaereal | The eight practice games and their sounds |
| [SLIP and Orbit](https://outside-audio.com), [Rhythm Slicer](https://github.com/mattaereal/awesome-mpc-sample), [Loopsy](https://github.com/GreasyCratez/Loopsy), [Melodee Poly, PD and Chip](https://github.com/keremimo/mpc-vst-melodee-poly), [Neural Amp Modeler](https://github.com/keremimo/mpc-vst-neural-amp-modeler), [MoonBass and TB-MPC-3-P-0](https://github.com/hdslave), [GeneralUser GS](https://github.com/mrbumpy409/GeneralUser-GS) | Outside Audio, mattaereal, GreasyCratez, Kerem Kiliç, Steven Atkinson, hdslave, S. Christian Collins | Plug-ins and a sound bank, shipped as their makers release them |

**What Perfect'OS adds**: the spoken course and its thirteen languages, the help
on the device, Beat-Train, Song to Kit, the French documentation, its own web
pages, boot art and sound, and the demo song "Le Cercle" by Cris Tof.

Full attributions are in [THIRD_PARTY.md](THIRD_PARTY.md), and the lesson
voices' in [courses/VOICE.txt](courses/VOICE.txt).

## Install

**You need** an Akai MPC Sample on firmware **1.3.0.12**, **1.4.0.7** or
**1.4.0.8**, and a microSD card. On any other firmware Perfect'OS does not
start and the stock app keeps running. On firmware 1.4, first turn on
**Developer Mode** in the stock app's Settings, on the **DEV ENHANCEMENTS
(BETA)** page.

1. **Back up your card.** If it has an `autorun` folder, move it somewhere
   safe.
2. Get `PerfectOS-MPC-Sample-<version>.zip` from this repository's
   [Releases](https://github.com/cparfait/perfectos/releases) page. If none is
   there yet, [build it from source](#build-from-source).
3. Unzip it, and copy the `autorun` folder and the `autorun.sh` file to the
   top level of the card. Do not rename or edit anything inside.
4. Put the card in the MPC and switch it on. On firmware 1.4, press **Yes**
   when it asks whether to run the card's script.

The [quickstart](docs/QUICKSTART.md) takes you from there to your first beat.

**With SampleBoot**, copy only the `autorun` folder into `autorun/mods/` and
give it a name.

**To go back**, press Power briefly and choose **MPC APP**, or delete
`autorun` and `autorun.sh` from the card.

**To update**, send the new zip through `http://perfectos.local`, **Update**,
or copy it by hand as above. Releases are signed with Perfect'OS's own key, so
it does not take Melodee's updates.

## The controls

<img src="docs/images/guide/panel.png" alt="The MPC Sample's controls in Perfect'OS, numbered and explained" width="100%">

## Documentation

| | |
| --- | --- |
| [Quickstart](docs/QUICKSTART.md) | Install, first start, a first beat |
| [Cheat sheet](docs/cheat-sheet.md) | The basic gestures on one page |
| [User guide](docs/GUIDE.md) | Every page and control |
| [Reference](docs/MELODEE.md) | The complete control reference and file formats |
| [Courses](courses/README.md) | How the lessons are written, to add or translate one |
| [Documentation in French](docs/fr/GUIDE.md) | Guide, [quickstart](docs/fr/QUICKSTART.md), [beginners' course](docs/fr/premiers-pas/README.md) and [glossary](docs/fr/glossaire.md) |
| Other languages | The guide, quickstart and cheat sheet in [German](docs/de/GUIDE.md), [Italian](docs/it/GUIDE.md), [Spanish](docs/es/GUIDE.md), [Portuguese](docs/pt/GUIDE.md), [Dutch](docs/nl/GUIDE.md), [Polish](docs/pl/GUIDE.md), [Ukrainian](docs/uk/GUIDE.md), [Russian](docs/ru/GUIDE.md), [Chinese](docs/zh/GUIDE.md), [Japanese](docs/ja/GUIDE.md) and [Korean](docs/ko/GUIDE.md) |

## Build from source

You need Docker (with `linux/arm64` support) and Python 3.

```sh
git clone --recurse-submodules https://github.com/cparfait/perfectos.git
cd perfectos
./build.sh
```

This builds the app, then runs the tests, a sound self-test, a monkey test and
the page previews. `./release.sh v0.4.4` makes the zip for the card; it needs
your own signing key, with its public half in `src/melodee/shell/update.h`.

| Path | Contents |
| --- | --- |
| `courses/` | The lessons, in thirteen languages |
| `src/melodee/` | The app: pages, shell, design system and web pages |
| `base/` | sample-base: drivers, runtime and install scripts |
| `core/` | ellic-core: the engine, the model and shared files |
| `sdk/` | Plug-in screen SDKs |
| `docs/` | The guides, in thirteen languages (`docs/<language>/`) |
| `tests/`, `tools/` | The tests; the build, docs and release tools |

`base/` and `core/` are submodules kept on this repository's own `base` and
`core` branches. [docs/FORK.md](docs/FORK.md) explains why, and how to follow
Melodee. [docs/IMPROVEMENTS.md](docs/IMPROVEMENTS.md) lists known gaps: good
places to help.

## Credits and licence

Perfect'OS is a fork of **Melodee by Kerem Kiliç (Ellic Studio)**, under the
same **AGPL-3.0-only** licence ([LICENSE](LICENSE)), with the additional terms
in [NOTICE](NOTICE). If Perfect'OS helps you, you can support Melodee's author
on [Ko-fi](https://ko-fi.com/keremimo).

Melodee's name, Ellic Studio's name and Melodee's art stay theirs. The demo
song "Le Cercle" is not under the AGPL: © 2026 Cris Tof, all rights reserved
([details](release/demo/README.txt)).

Perfect'OS is not affiliated with or endorsed by inMusic or Akai Professional.
MPC and MPC Sample are trademarks of inMusic Brands.
