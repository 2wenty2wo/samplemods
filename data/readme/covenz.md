# Covenz

![Covenz](docs/screenshots/covenz.png)

A mono drone voice that drips into a dirty delay, and a delay that talks back. An instrument for Akai MPC standalones, by
GreasyCratez.

Status: Tested on the MPC Key 61 (MPC OS 3.11.0.12).

## Playing it
- Keys or pads play it (last key wins). Middle C plays the **Tonic** knob as it stands; other keys move from there.
  Pitch bend, sustain, aftertouch and mod wheel (more touch pressure) work. No MPE.
- **DRONE** holds the voice without keys. It is off when the plugin loads. Transport stop and all-notes-off let the keys
  go; DRONE stays until you switch it off. Without a key or DRONE the delay dies
  away in about 8 s (gone within 10 s), however long the Time; only above 96 % Decay can it ring on. All Sound Off
  always silences it. No factory program turns DRONE on.
- **Time** is the delay's clock: long times are dark and noisy, and the pitch bends while it moves. **Decay** full feeds
  itself. **Filter** sits inside the loop, **Absorb** darkens and quietens after it.
- **Crackle** lets the loop shake the loudness, **Warp** the pitch, **Flutter** lets the sub-tones shake the clock. With
  Crackle, Warp and Flutter at 0 and no pitch cord, it plays in tune.

## Pages
- **PANEL**: the box (its knobs and plates work) and four Q-Link columns beside it.
- **TOUCH**: tap a bridge and a gate to join them. **Latch** on: plates stay. Latch off: a touch lets go by itself after
  Touch Time (VOICE page). **Clear** lets all go.
- **PATCH**: tap a square to plug a cord from the row into the column. Two squares are wired already (Sub into Time Mod,
  Stir into Filter CV); a cord into that input replaces them. **Unpatch** (VOICE page) pulls every cord.
- **VOICE**: the outside source (hiss, hum, cable buzz) with Strength and External, keys and trims.

## Left out
The audio input (an instrument gets no audio; there are outside noises instead), MIDI clock or tempo sync, presets of
cords as separate files. An effect twin could use `src/cv_engine.h`; it is not part of this build.

## Install
MPC OS 3.10.1 or later, External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and External
Plugin Support). Copy `GreasyCratez - VST - Covenz` into a `VST2 Plugins` folder on a drive. It is an instrument, so it
does not run on the MPC Sample.

## Build
`python tools/build_all.py`. The 3D pages are baked with `python tools/stomp3d/bake.py` (and `--page=touch`, `patch`,
`voice`; needs Blender). `tools/stomp3d` is the house kit.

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

MIT, see [LICENSE](LICENSE). All DSP and artwork are ours; fonts are under the SIL Open Font License (see tools/fonts).
