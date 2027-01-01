# Sorrowz

![Sorrowz](docs/screenshots/sorrowz.png)

A book of sad recordings you play: thirty-two worn tapes in four chapters, five voices, on a white keyboard between two
cheeks of old pine. An instrument for Akai MPC standalones, by GreasyCratez.

Status: Tested on the MPC Key 61 (MPC OS 3.11.0.12). Most tapes are computed by the plugin's own tools; six are re-aged public-domain recordings.

## Playing it
- Keys or pads play it. Five voices; a sixth takes the oldest. No velocity unless **touch** is on.
- A tape plays once. With **remain** past half a held key starts it again after a short **gap**. From 90 % ("lingers")
  it keeps running after you let go and dies away by itself over about 25 seconds (programs "Choir That Stays" and
  "Breath, Kept"). Only at the very top ("for good") it stays. Turning remain down, transport stop, All Notes Off and All
  Sound Off end it.
- **dusk** slows the tape, up to three octaves. **weather** is each tape's own unease (wobble, sag, flutter and holes, a
  second head, sinking late). **arrive** is the fade in. **tide** works backwards: the higher, the quieter.
- **fog / ache** low-pass and its resonance, **thin / glint** high-pass and its resonance.
- The tapes reach C2 to C6 (MIDI 36 to 84). Outside that you get fax and radio noise; in the first three keys past each
  end the noise takes turns with the note. **height** (two triangles, or the knob) moves you by octaves; both triangles
  together go home.
- The pitch wheel bends (**bend** sets how far); pulled all the way down it stops the tape.
- **turn** on the keyboard goes to the next tape.

## Pages
- **PLAY**: the keyboard, the page of the book in use, four Q-Link columns.
- **BOOK**: four chapters (memory, thought, outside, heart), eight pictures each. Tap one.
- **TAPE**: wear, hiss, wow, flutter, drop-outs, heat, age, gap, motor. **KEYS**: mono, touch, glide, bend, height, tune, spread,
  static.

Programs: 40, ten a chapter. Only the chosen tape is in memory (under 3 MB; a change takes a moment and held notes stay on
the old tape). If a tape file is missing, a soft stand-in tone plays.

## Left out
MIDI settings and preset selection from key pairs (the BOOK page does it), a printed book and a mono-only output (there is
a little **spread**; 0 % is mono).

## Credits
Recorded sources (VSCO 2: Community Edition and Versilian Community Sample Library, both CC0 1.0): see
`Content/Tapes/CREDITS.txt`.

## Install
MPC OS 3.10.1 or later, External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support). Copy `GreasyCratez - VST - Sorrowz` (about 83 MB) into a `VST2 Plugins` folder on a drive. It is an
instrument, so it does not run on the MPC Sample.

## Build
`python tools/build_all.py`. Tapes: `python tools/make_tapes.py`. The 3D pages: `python tools/stomp3d/bake.py` (and
`--page=book`, `tape`, `keys`; needs Blender).

## Changes

- 0.1.1: factory preset volumes evened out, so this plugin matches the other GreasyCratez instruments. Saved projects keep their volume. Tested on the MPC Key 61 (MPC OS 3.11.0.12).
- 0.1.0: first release.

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

MIT, see [LICENSE](LICENSE). Tape credits are in `Content/Tapes/CREDITS.txt`; fonts are under the SIL Open Font License.
