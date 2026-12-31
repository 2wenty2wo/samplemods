# Mimicz (GreasyCratez)

![Mimicz](docs/screenshots/mimicz.png)

Your sound, reshaped by a phrase it remembers. Record up to 12 s from the track; the phrase is never played back, its
tone and movement shape whatever you play. Version 0.1.0.

**Status:** 0.1.0, tested on an MPC Key 61 (MPC OS 3.11.0.12). CPU load on the MPC is not measured. Not tried on an MPC Sample.

An insert effect only. The DSP, ranges and curves are our own.

## Use
- **Face**: the four white wheels turn Amount, Timbre, Attack and Sense (drag sideways). The red number is the phrase;
  tap or drag it to change phrase.
- **Phrase**: My Take, or one of six built-in phrases (Vowels, Bells, Clockwork, Tide, Swarm, Bass Walk). With no
  take recorded, My Take uses Vowels.
- **Record** (footswitch): on, play, off. It stops by itself at 12 s. A take shorter than 0.1 s or silent is dropped.
  **Audition** plays the processed phrase once. **Clear Take** forgets it. **Engage** bypasses.
- Every control below has a neutral middle and two different sides. All in the middle = your input, unchanged, late by
  the delay shown on screen.

| Control | Left | Right |
|---|---|---|
| Amount | Carve: cuts where the phrase is strong | Drive: boosts there |
| Timbre | Mirror: the phrase's shape turned upside down (about 800 Hz) | Vocode: the phrase's shape on your pitch |
| Attack | Bloom: swells | Snap: sharper hits |
| Sense | Picky: needs louder playing | Eager: reacts to more |
| Slices | Against: short stamps of the least alike moment | Match: of the most alike |
| Resonance | Clang: out-of-tune ringing | Tuned: rings on shared peaks |
| Repeats | Rev: backwards echoes | Fwd: echoes |
| Distance | Smear: close and diffuse | Apart: up to 0.9 s |
| Tone | Dark phrase | Bright phrase |
| Damage | Crush: sample-rate loss | Drive: distortion |
| Pitch | phrase down 4 octaves | up 4 octaves (your pitch stays) |
| Stretch | Fast: up to 10x | Slow: down to 1/10 |

- **Mode**: Loop (the phrase cycles), Step (each new hit moves to its next piece), Self (your input shapes itself).
- **Resolution**: Low, Mid, High: delay 14.5, 29 or 58 ms at 44.1 kHz (reported to the host). **Mix** matches the dry
  to that delay. **Level** -24 to +12 dB.
- **BENT** page: Shuffle, Torn, Swap, Stuck, Drag, Freeze, Grit; Bend switches them all in.
- MPC Sample Knob FX: Amount, Timbre, Mix; shift Slices, Resonance, Pitch. There is no screen there, so no Record:
  a Sample owner gets the built-in Vowels phrase (or a take already saved in the project, if there is one).
- 31 programs, 5 of them bent. Programs named "My Take" use your recording.

## The take in the project
Saved as 8-bit (mu-law): about 530 KB for 12 s at 44.1 kHz. It sounds slightly noisier after reloading than it did
when recorded; as a shaper the difference is small. Above 50 kHz every other sample is saved. A project never opens
recording.

## Limits
- One mono take, one per plugin copy. No separate record input, microphone, memory slots, MIDI, retime hold or step
  markers. Pieces in Step mode are found from the take's hits (or 8 equal parts).
- Nothing follows the MPC tempo; Step follows your hits.
- Resonance and Repeats ring on after the input stops; Engage off cuts them.
- Audition is for checking the take; on tonal takes it can sound slightly grainy.
- Peaks above about -0.7 dBFS are rounded off.
- Record, Audition, Clear Take, Engage and Phrase are not on Q-Links.
- CPU: about 1.5 % of one core of the build PC (other work running); MPC CPU not measured.

## Build
`python tools/build_all.py` (skin bake: `python tools/stomp3d/bake.py`, needs Blender). Install needs MPC OS 3.10.1+
with External plugins enabled (Preferences > Enhancements (Beta) > Enable Enhancements and External Plugin Support).
On the MPC Sample: firmware 1.4.0+ with MIDI Config > Dev Enhancements (Beta) > Custom Plug-In Support. MIT licence.

## Changes

- 0.1.0: first public release.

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
