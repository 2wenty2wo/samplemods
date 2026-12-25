# GUDvoid

An insert effect plugin for Akai MPC standalone hardware, by BIG1990.

_Describe what the plugin does here. This file is included in the distributable zip._

## Build

```
python tools/build.py plugins/GUDvoid
python tools/package.py plugins/GUDvoid
```

## Project layout

- `plugin.json` - manifest (name, manufacturer, uid). The `uid` must match the C++ `uniqueId`.
- `src/GUDvoid.cpp` - the plugin source (parameters and DSP).
- `ui.json` - which parameters appear on the MPC screen, in which order.
- `build/` - build output (the deployable `BIG1990 - VST - GUDvoid` folder lives here).
- `dist/` - zips produced by `package.py`.
