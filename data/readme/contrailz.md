# Contrailz 0.1.0 · GreasyCratez

![Contrailz](docs/screenshots/contrailz.png)

**A resynthesizer: it hears each note you play, takes it, and plays it back as something else.** Held blurs, synth
lines, stutters and swells, in two channels (A and B) that take turns, each shaped by an envelope and moved by one
**Dimension** knob.

**Status:** tested on the MPC Key 61 (MPC OS 3.11.0.12). CPU load on an MPC is not measured. Not tried on an MPC Sample.

## Install

Copy `GreasyCratez - VST - Contrailz/` into a `VST2 Plugins` folder on a drive. The MPC needs **MPC OS 3.10.1 or later**
and External plugins switched on (Preferences → Enhancements (Beta) → Enable Enhancements and External Plugin Support).
On an **MPC Sample** (firmware v1.4.0 or later) it runs as Knob FX: MIDI Config → Dev Enhancements (Beta) → Custom
Plug-In Support, installed through its microSD card in SD Card Access mode.

## Signal

In → **onset detector** → channel **A** or **B** takes the note → **Voice** → **Envelope** → **Dimension** → mixed with
**Dry** → **Drive** → **Tone** → **Volume** → out. Stereo in, stereo out.

## Controls

* **Voice**, and what **Dimension** does in it:
  * **Blur 0, +1, -1, +/-1** hold the note without its attack and decay, alone or with an octave above, below or both.
    Dimension is a delay: time, darkness and feedback together. Moving it bends the pitch. +/-1 has a longer delay.
  * **Synth A** (hard, digital) and **Synth B** (airy, chorused) play up to five of the notes they hear. Dimension is a
    low-pass filter.
  * **Glitch A** loops a piece of the note. Dimension picks 45, 90, 180 or 360 ms.
  * **Glitch B** keeps six pieces, written at random. Dimension scrolls through them. Env Time sets how often it takes a
    note: seldom at 0, every note at Infinite. With Dry below 15 % its loops interrupt the dry sound.
  * **Swell A** fades the live sound in, into a delay (Dimension). **Swell B** adds a sustaining fuzz.
  * **User A, User B** bring back your saved sounds.
* **Env Shape**: fall, triangle, square, sine, rise, random. **Env Time**: 40 ms to 8 s, then **Infinite** (until the next
  note), then **Repeat**. In Repeat, and for random, the place inside a shape's zone sets the speed (2.4 s to 75 ms).
* **Trigger Mode**: **Poly** (A and B sound together), **Mono** (a new note stops the last one), **Manual** (the **A** and
  **B** switches take the notes).
* **Drive** with **Auto Gain**, **Tone** (rolls off highs; fully up is out of the path), **Dry** (equal at 50; past it
  the dry sound comes further forward; above 75 the effect goes down), **Volume**.
* **LFO** on Dimension: **Depth**, **Freq**, **Shape**, **Source** (LFO, or one envelope per note). Depth is the
  whole width of the swing: 20 % at Dimension 50 moves it from 40 to 60. **LFO Sync** follows
  the MPC's tempo.
* **Setup**: **Sensitivity**; **Learn Level** listens for three seconds while you play and sets it; **A + B Keys**
  (Toggle, Latch, Hold); **Record Dimension** and **Record Drive** (press, turn the knob for up to ten seconds, press
  again: it loops until you turn the knob); **Save User A / B**; **Defaults** (press twice); **Tails**; **Width**.
* **Bent** (off unless **Bend** is up): Flutter, Skew, Haze, Static, Crosswind, Sag, Misfire.

## Pages and Q-Links

Q-Link columns run top to bottom.

| Page | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| PEDAL | Env Shape, Env Time, Dimension, Voice | Drive, Tone, Dry, Volume | LFO Depth, LFO Freq, LFO Shape, Mod Source | Trigger Mode, A, B, Engage |
| SETUP | Sensitivity, A + B Keys, Learn, Auto Gain | Width, LFO Sync, Record Dim, Record Drive | Save User A, Save User B, Defaults, Tails | |
| BENT | Flutter, Skew, Haze, Static | Crosswind, Sag, Misfire, Bend | | |

On the deck, A and B are the keys **HOLD A** and **HOLD B**, and Engage is **PEDAL**. The pedal's own knobs and
switches can be touched too; they are the same controls. The red words on the
pedal belong to the red LFO knobs on the deck.

## Programs

40 programs: Init, **Blur** (8), **Synth** (7), **Glitch** (7), **Swell** (5), **Drive** (2), **Drums** (3), **Hands**
(1, for Manual mode), **Bent** (6).

## Knob FX (MPC Sample)

| | Knob 1 | Knob 2 | Knob 3 |
|---|---|---|---|
| Main | Dimension | Env Time | Dry |
| SHIFT | Voice | Env Shape | Drive |

Everything else stays at Init's values. User A and B are empty there.

## Honest notes

* A held note speaks about 60 ms after its attack: that time is needed to hear its pitch. Glitch A speaks after one loop.
* Blur and Synth rebuild a note from its 128 strongest partials. On a snare or a full mix that gives a cluster or a chord,
  not the hit itself. A note one octave above another can be heard as part of it by the Synth voices.
* A and B do nothing in Poly and Mono. With a Swell voice they are always momentary
  on the screen: the sound goes in while your finger is there. From a Q-Link they stay on until you turn them off.
* The User sounds and recorded movements are kept in the project, not in the program list.
* The lamps show settings, not live sound levels: A and B are lit in Poly and Mono (both channels listen) and while held
  in Manual, MOD follows the Dimension knob and turns red while recording, the middle one is red while Drive is recorded.
* A slow leveller keeps held sounds from growing louder than your playing.
* **Level:** programs sit within about 2 dB of bypass on plucks; the slow swells are lower on fast playing.
* Left out: expression pedal jack (use Q-Links or automation), 9 V, relay bypass, lamp brightness.
* CPU: under 1 % of one core of the build PC; on an MPC it is unmeasured and will be several times that.
  Memory about 3.3 MB per instance.

## Changes

- 0.1.0: ten voices, three pages, 40 programs.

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
