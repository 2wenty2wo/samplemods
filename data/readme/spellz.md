# Spellz

![Spellz](docs/screenshots/spellz.png)

A stereo bucket-brigade delay under digital control, for Akai MPC standalone hardware (effect). By GreasyCratez.

**Status:** 0.1.2, tested on an MPC Key 61 (MPC OS 3.11.0.12). Not tried on an MPC Sample or in the MPC desktop software.
CPU load on the MPC has not been measured.

## What it does

- A preamp (COLOR) with its level held still: warmth first, then the delay line overloads while the dry stays clean, then both.
- Two bucket lines whose sample rate really moves: Time, tap, divisions, the LFO, Arp and Half Clock bend what is already inside.
  Time 5 ms to 1 s; Half Clock up to 2 s with a grainier, darker sound.
- FILTER in the loop (left low-pass, right high-pass), a soft limiter, an edge-of-endless zone around Feedback 74 to 86, runaway above.
- Hold the TAP switch: Swell (Feedback climbs to Swell To) or Hold (the loop keeps itself). Latch does the same without a finger.
- LFO: sine to square to triangle, skew, a Lorenz chaos blend, Arp (octaves, fifths, fourths, glitch), LFO Sync, and a mod matrix.
- Spread (offset lines, then ping-pong), Sync to the MPC tempo, Duck, Low Cut, Age.
- BENT page: eight circuit bends.

34 programs (Init, 29 more, 4 "Bent: ..."). Knob FX on the MPC Sample: Time, Feedback, Mix; shift: Color, Depth, Filter.
Init is Sync = MPC: the Time knob picks six note values; set Sync to Free for smooth time (not on the MPC Sample: it has no such knob).

## Install

MPC OS 3.10.1 or later, with Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support. Copy
`GreasyCratez - VST - Spellz` into a `VST2 Plugins` folder on a drive. MPC Sample: firmware 1.4.0 or later, MIDI Config >
Dev Enhancements (Beta), then Custom Plug-In Support; install through its microSD card (SD Card Access mode).

## Build

`python tools/build_all.py`. The 3D pages are baked separately: `python tools/stomp3d/bake.py` and `bake.py --page=shift` (Blender).

## Not done

No insert loop, expression / CV or MIDI. The four mode keys are Hold, LFO Sync, Trails and Half Clock.
Tap twice or more to set the tempo.
CPU on a PC core: about 1.2 to 1.9 %, about 3 % worst. It has not been measured on an MPC.

## Changes

- 0.1.2: the TAP / HOLD key and footswitch are now touch pads, so a long press keeps holding until you let go.
- 0.1.1: the TAP / HOLD key and footswitch now react to every tap and hold while you press. Tapping with Sync on MPC moves Sync to Tap.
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

MIT, see [LICENSE](LICENSE). Fonts under the SIL Open Font License (`tools/fonts/`).
