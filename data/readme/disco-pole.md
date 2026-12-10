# Disco Pole

A resonant four-pole low-pass filter with input drive and envelope modulation for Akai MPC Sample, inspired by the Waldorf MiniWorks 4-Pole.

- [Download v0.2.0](https://github.com/baktagurk/disco-pole/releases/tag/v0.2.0)
- [English user guide](docs/Disco-Pole-User-Guide.md)

Requires MPC Sample firmware 1.4.0 or later with Custom Plug-In Support enabled. Copy the complete extracted plugin folder into `VST2 Plugins` on the microSD card.

| Layer | Knob 1 | Knob 2 | Knob 3 |
| --- | --- | --- | --- |
| Main | Cutoff | Reso | Env Amt |
| SHIFT | Drive | Env Time | Mod |

Start with a drum loop, Cutoff around 550 Hz, Reso at 55%, and Env Amt at +88%. Hold SHIFT to set Drive to +3 dB and Env Time to 150 ms, then compare **Follow**, **Gate**, and **Off**. The effect sums stereo to mono before filtering.
