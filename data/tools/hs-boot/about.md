# HS Boot

A free SD-card boot menu loader for the MPC Sample. This is the loader only — it does not ship an OS. Before anything starts, a menu on the Sample's screen lets you run Stock or any other OS built for the Sample from one card.

HS Boot is the boot code from the earlier D.S.B Boot card, now in its own repository. Releases are developer previews (`0.1.0 Developer Preview N`). The old D.S.B Boot card also bundled Stock plus HS FX; this loader does not include HS FX.

Turn the data encoder (or tap a pad) to browse, push to boot. Left alone, it starts the last system you used after a countdown. If a system crashes twice in a row, the next power-on defaults to Stock. Themes include Records, SD Card, Classic and Carousel; SHIFT + turn switches between Records and SD Card on those builds. Drop a square PNG as `dsb-cover.png` in an OS entry folder for a custom cover. Official D.S.B edition ZIPs (`records-official` / `sdcard-official`) use the official flat D.S.B wordmark and include community cover artwork.

Card layout depends on stock firmware:

| Stock firmware | Files at the card root | Where added OS entries go |
|---|---|---|
| **1.3.0.12** | `autorun/` and its contents | `autorun/os/<entry>/` |
| **1.4.0.7 or 1.4.0.8** | `autorun.sh`, `boot/`, `os/`, and the other extracted files | `os/<entry>/` |

On 1.4, enable Developer Mode in Settings → Dev Enhancements (Beta) and accept Akai's prompt to run the autorun script. Pick one ZIP from GitHub Releases that matches your firmware, extract it to the card root, then add OS folders from each creator's release.

Downloads and walkthrough: [D.S.B guide — HS Boot](https://www.henryskillz.com/dsb-guide#hs-boot-downloads).
