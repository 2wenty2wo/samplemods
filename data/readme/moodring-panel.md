<!-- SPDX-License-Identifier: MIT -->
# MoodRing Panel

A companion screen for
[MoodRing](https://github.com/GreasyCratez/MoodRing) by GreasyCratez, the MOOD
MKII-style wet channel and micro-looper for MPCs. MoodRing stays as it is
released: this package is installed beside it and reads its parameters through
the host. It is built on the
[Sample Plugin SDK](https://github.com/keremimo/sample-plugin-sdk)'s
companion format ([sdk/docs/companions.md](sdk/docs/companions.md)), a
submodule here.

The look is MoodRing's own skin (its `tools/make_skin.py`): the lilac pedal
face with plum print and pink caps, the dark hidden-options panel, the red dip
banks, the bent board, and its face, Barlow Semi Condensed. It is redrawn for
the MPC Sample's 320 x 218 page and 320 x 144 strip.

| PEDAL | HIDDEN |
|---|---|
| ![PEDAL](pictures/pedal.png) | ![HIDDEN](pictures/hidden.png) |
| **DIPS** | **BENT** |
| ![DIPS](pictures/dips.png) | ![BENT](pictures/bent.png) |
| **MIDI** | **Strip** (an effect in a chain) |
| ![MIDI](pictures/midi.png) | ![Strip](pictures/strip.png) |

## Controls

MoodRing is an effect, so the panel lives on an effect chain.

**On the chain** (the strip under the slots): K1-K3 turn the row in hand.
The top line shows the page, and each channel's LED and mode. Melodee keeps
the rest: the wheel and Minus / Plus for the chain, Push to open the full
page.

**On the full page** (Push on MoodRing's slot):

| | |
|---|---|
| Minus / Plus | page: PEDAL, HIDDEN, DIPS, BENT, MIDI |
| Wheel | row; the bar at the left edge marks it |
| K1 K2 K3 | the row's left, centre and right control |
| Push | loop footswitch |
| PEDAL, bottom row: K1 / K3 | wet / loop footswitch |
| DIPS: wheel, Push | walk the sixteen switches, flip one |
| B3, or Shift + Push | back to the chain (Melodee's) |

The page and row you leave on the full page are the ones the strip turns.
The row in hand shows its values. A white dot marks where a pot sits while it
has not reached its control's value. The footswitch LEDs follow MoodRing's:
wet red when on, pale pink with Freeze; loop dim while it listens, red when on,
orange while it overdubs.

## Files

| File | |
|---|---|
| `moodring_panel.cpp` | the screen: drawing, input, K1-K3 |
| `screen.json` | MoodRing 0.3.0's 60 parameters (VST2 ID `MdRg`), by its own index and name; a handle is MoodRing's index |
| `fonts.py`, `fonts.h` | Barlow Semi Condensed drawn into the library; `fonts.h` is checked in |
| `fonts/` | the faces (SIL OFL 1.1), as MoodRing ships them |
| `sdk/` | the Sample Plugin SDK (MIT), a submodule: the format's headers and `sample-preview` |
| `LICENSE` | MIT, with MoodRing's MIT notice for its look |

## Install (Melodee)

Download `MoodRing-Panel-<version>.zip` from the Releases page and unzip it.

1. MoodRing's release folder `GreasyCratez - VST - MoodRing` in
   `Melodee/Plugins/` on the card.
2. `MoodRing Panel/` in `Melodee/Plugin Screens/`.
3. Open a chain: **SHIFT** + **KNOB FX** for the selected track's (or the
   mixer's FX for a bus or the master). Pick a slot, then in the effect picker
   the last family, **Plug-ins**, and **MoodRing**.
4. The panel draws under the slots. Push opens its full page.

If MoodRing's parameters change in a later release, the host finds a name
that does not match, shows its own pages instead and says why in
`Melodee/Plugin Screens/problems.txt`. This version is for MoodRing 0.3.0.

## Build

```sh
git clone --recursive <this repository>
make package
```

writes `MoodRing Panel/`: `screen-aarch64.so`, `screen.json`, `LICENSE`. It
builds with `zig c++ -target aarch64-linux-gnu.2.17` unless `AARCH64_CXX`
names another aarch64 Linux compiler. The library needs only the C library
and exports only `sample_companion_entry`.

To see it on a computer, build MoodRing there with inMusic's SDK
(`mpc-plugin-builder-sdk`, its `framework/` on the include path):

```sh
c++ -std=c++17 -O2 -shared -fPIC -I<mpc-plugin-builder-sdk>/framework <MoodRing>/src/MoodRing.cpp -o moodring.so
```

and run:

```sh
make preview all
mkdir -p "MoodRing Panel" && cp screen.json "MoodRing Panel/" && cp moodring-panel.so "MoodRing Panel/screen-aarch64.so"
sdk/build/sample-preview moodring.so out --companion "MoodRing Panel" wheel:1 plus plus strip
```

(`library` in screen.json names the file; the preview loads it whatever it
was built for.)
