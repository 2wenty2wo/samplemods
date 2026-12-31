# Hallz

![Hallz](docs/screenshots/hallz.png)

The **big studio hall reverb of the 1980s**, with its ivory remote on the desk, for Akai MPC standalones, by GreasyCratez. Halls whose
echoes wander at random without bending the pitch, rooms, plates and an ambience, and two sliders that draw how the reverb *begins*: from an
instant crack to a sound that arrives backwards. Put it on a drum loop, a snare, a voice, keys or a send.

Modelled on the features and published behaviour of a studio reverb of 1986 and its desk remote. Independent work: not made,
endorsed or checked by its maker. No recording, impulse response or measurement of a real unit was used, and no code of it. The code,
the artwork and the program names are ours.

## The pages

Q-Links are columns, read top to bottom, left to right. The red glass shows the algorithm, the Reverb Time, the first second of the reverb
(worked out from the sliders) and the input level: 0 is 12 dB below full scale, the last lamp is full scale. The five algorithm keys are there
on every page of the remote.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| **HALL** | Reverb Time, Size, Predelay, Mix | Shape, Spread, Diffusion, Duck | HF Cutoff, RT HF Cut, Bass Mult, Crossover | Algorithm, Spin, Wander, Hold |
| **ECHOES** | L > L Level, Delay; R > R Level, Delay | R > L Level, Delay; L > R Level, Delay | Algorithm | |
| **MORE** | Low Cut, Shelf, Width, Output | Tail Level, Decay Opt, Convert, Sync | Link, Engage | Algorithm |
| **BENT** | Ring, Spin Out, Backward, Clock | Bit Rot, Solder, Wire, BEND | | |

A slider that does nothing in the running algorithm has a faint name and a dark window.

- **Algorithm:** *R Hall* never stands still, *Hall* does, *Room* is smaller and denser, *Plate* is bright and thick at once, *Ambience* is
  mostly early sound around the source.
- **Size** (4 m a closet, 38 m a great hall) sets the scale of everything. With **Link** on *Reverb* it leads Reverb Time and Spread: the
  windows show what you get. On *Effects* they stay where you put them.
- **Shape** and **Spread** draw the start. Shape 0: all at once, and Spread does nothing. 32: a little softer. 64: it swells and holds for about
  Spread. 128: a second, lower wave comes back from the rear wall. 255: that wave is louder than the start, so it sounds backwards. You hear
  them best when Reverb Time is short.
- **Bass Mult** makes everything below **Crossover** ring longer or shorter. **RT HF Cut** is the air: treble above it dies sooner.
  **HF Cutoff** darkens the whole reverb, **Shelf** puts some of that treble back.
- **Spin** is how often the echoes move, **Wander** how far (R Hall and Ambience). A long note stays in tune.
- **Hold** closes the door: nothing in, nothing lost. Reverb Time all the way up is Infinite, the same thing while you can still hear the room answer.
- **Predelay** in milliseconds, or in note values with **Sync**. The four **echoes** do not move with it. **Diffusion** makes them soft.
- **Tail Level** (Ambience): 70 is natural, 0 just stops. **Decay Opt** (Hall, Room, Plate): the end of the tail gets less coloured.
- **Duck** keeps the reverb down while you play. **Convert** adds the grain of early converters. **Engage** off = the dry sound, bit for bit.

**BENT** has seven circuit bends: a tap that hangs and rings, dice gone mad, a hall that swells and stops dead, a starved clock, short words,
bad solder, and Wire (*Cross*: the hall answers from the other side, *Hot*: the loop is driven). BEND down = the stock reverb, bit for bit.

## Programs

28: Init, Large Hall, Hall With A Stage, Medium Hall, Small Hall, Big Church, Stone Chapel, Jazz Night, Music Club, Lecture Room, Living Room,
Wood Room, Echo Chamber, Vocal Plate, Snare Plate, Fat Plate, Brick Wall, Inside Out, Big Bottom Toms, Parking Garage, Chorus Room, Drum
Ambience, Voice In A Room, Endless Pad, and four "Bent:" ones. For a send, turn Mix to 100 %.

## Install

Copy `GreasyCratez - VST - Hallz` into a folder named `VST2 Plugins` on a drive of the MPC. It needs **MPC OS 3.10.1 or later** and
Preferences > Enhancements (Beta) > **Enable Enhancements** and **External Plugin Support**.

**MPC Sample** (firmware 1.4.0 or later; MIDI Config > Dev Enhancements (Beta), then Custom Plug-In Support): runs as a Knob FX.

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Turn | Reverb Time | Size | Mix |
| SHIFT + turn | Shape | Spread | Algo (Algorithm) |

## State of this version (0.1.0)

- Built and tested offline, and tested on an MPC Key 61 (MPC OS 3.11.0.12) on 2026-12-25. Not tried on an MPC Sample.
- CPU: about 1 to 2 % of one core of a PC at 48 kHz, slowest program. Not measured on an MPC. Delay memory: 3.6 MB.
- Reverb Time is right within 10 % between 500 Hz and 2 kHz, and within about a third at 125 Hz and 8 kHz. In rooms under about 10 m, single low notes can ring a little shorter or longer.
- A Reverb Time under about half a second also makes the room itself smaller: a great hall cannot be that short.
- The bends Clock and Bit Rot shorten the reverb; that is what they do to the original's kind of memory.
- It follows what is published about the original (controls, ranges, what they do). It is not its program code, and it was never compared with one.
  If you have recordings of a real unit, `tools/ir_compare.py` puts them side by side with `tests/ir_render.cpp`.

## Build

`python tools/build_all.py` inside Akai's MPC Plugin SDK (`plugins/Hallz`).

## Changes

- **0.1.0**: first public release.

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

MIT, Copyright (c) 2026 GreasyCratez. Fonts: SIL Open Font License (texts in `tools/fonts/`).
