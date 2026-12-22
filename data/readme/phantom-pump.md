# RubiKod — instruments et effets pour MPC autonome

Trois plugins gratuits par **MÜSSLIN / RubiKod Records**, testés par le créateur sur sa MPC sous OS 3.11. Les tests sur ordinateur complètent ce retour matériel ; ils ne constituent pas une certification de tous les modèles ni une garantie d’absence de bugs.

| Plugin | Version | Contenu | Téléchargement MPC |
|---|---|---|---|
| X’TRIM | 1.6.0 | Synthétiseur, 612 presets, six pages | [XTRIM_v1.6.0_MPC.zip](downloads/XTRIM_v1.6.0_MPC.zip?raw=true) |
| PHANTOM | 1.0.1 | Instrument de kicks, 10 presets, trois pages | [PHANTOM_v1.0.1_MPC.zip](downloads/PHANTOM_v1.0.1_MPC.zip?raw=true) |
| PHANTOM PUMP | 1.1.0 | Effet de pompage au tempo, 76 presets, trois pages | [PHANTOM_PUMP_v1.1.0_MPC.zip](downloads/PHANTOM_PUMP_v1.1.0_MPC.zip?raw=true) |

**Distribution des plugins compilés uniquement : les sources ne sont pas publiées.** Les ZIP sont ceux fournis pour les essais, sans modification de leur contenu. [Empreintes SHA-256](downloads/SHA256SUMS.txt). Publication autorisée par le créateur le 19 décembre 2026.

Requires standalone MPC OS 3.10.1 or later. Enable both **Enable Enhancements** and **External Plugin Support** in Preferences → Enhancements (Beta). Back up your previous plugin folders outside VST2 Plugins, copy each complete plugin folder from its ZIP, safely eject the drive and restart the MPC. These archives contain ARM32/ARM64 builds, not desktop VST3/AU builds. X’TRIM and PHANTOM are instruments and do not run on MPC Sample.

[Catalogue MÜSSLIN](https://www.musslin.com/laboratoire) · [Don PayPal facultatif](https://www.paypal.com/paypalme/YannickMusslin)

## PHANTOM 1.0.1

![PHANTOM — trois pages](assets/PHANTOM_v1.0.1_3_Pages.png)

Dix profils de kicks originaux inspirés des familles 808/909. Page STEPS retirée ; volets **PHANTOM, TONE, SETUP** conservés, ainsi que les presets et le moteur. Les anciens paramètres de pas restent enregistrés pour préserver les projets. W1 MIT de George Yohng protège les crêtes du kick audible.

Ghost coupe le kick Main. Le signal KEY séparé et le sidechain natif dépendent du routage disponible dans l’hôte ; ce plugin ne peut pas insérer automatiquement Mother Ducker sur d’autres pistes. PHANTOM KEYMUTE reste un compagnon distinct, non modifié par cette mise à jour. Voir le guide dans l’archive. Le retour général du créateur ne constitue pas une confirmation détaillée de toutes les possibilités de routage KEY.

## PHANTOM PUMP 1.1.0

![PHANTOM PUMP — trois pages](assets/PHANTOM_PUMP_v1.1.0_3_Pages.png)

Effet de pompage stéréo synchronisé au tempo, sans kick fantôme, KEYMUTE ou Mother Ducker. Page CURVE retirée ; **PUMP, TIMING, W1** conservées. **76 presets : les 12 historiques et 64 nouveaux**, répartis en Deep House, Melodic, Bass, Pads, Techno, Broken, Subtle et Creative.

Les courbes Custom restent enregistrées dans les presets, sans éditeur de points affiché. Moteur de pompage et noyau W1 inchangés. Le W1 est un limiteur sample-peak à relâchement fixe, pas un true-peak ni un détecteur du kick. Ce plugin peut aussi proposer ses commandes Knob FX sur MPC Sample (firmware compatible), sans validation matérielle annoncée pour cette cible.

## X’TRIM 1.6.0
### Electronic synthesis for standalone Akai MPC

![X’TRIM 1.6.0 — six native SDK interface previews](assets/XTRIM_v1.6.0_6_Pages.png)

**612 presets · 145 parameter IDs retained · six redesigned pages · MPC Plugin Builder SDK 1.2**

X’TRIM is an independent synthesizer for standalone MPC, built for melodic electronic music. The 1.6.0 release introduces a redesigned static cyan/violet interface while retaining the existing synthesis engine and sound library.

**Current release — successfully tested on the creator’s MPC (MPC OS 3.11).** Free download on GitHub, or via MÜSSLIN with email registration and optional donations.

[Download X’TRIM 1.6.0](https://www.musslin.com/members?product=xtrim-1-6-0) · [Product page / six pages](https://www.musslin.com/product-xtrim-1-6-0.html) · [French installation guide](https://www.musslin.com/downloads/XTRIM_v1.6.0_Guide_FR.md) · [Technical tests (FR)](https://www.musslin.com/downloads/XTRIM_v1.6.0_Resultats_FR.md) · [SHA-256](https://www.musslin.com/downloads/XTRIM_v1.6.0_SHA256.txt)

## What's new in 1.6.0

- Six native pages: MAIN, FX, OSC, ENV, LFO and GATE.
- New cyan/violet static skin and redistributed MAIN controls.
- Removed touchscreen keyboard, global octave buttons, internal pitch/modulation wheels and associated note-generation/monitoring paths.
- Preserved physical pads, external MIDI notes, pitch bend, CC1, sustain, expression and oscillator octave controls.
- 612 presets and the order of 145 parameter IDs retained. Historical keyboard controls remain reserved but inactive; old project transpositions using those controls must be applied directly in MPC.

## Installation

1. Back up projects and personal presets. Power off the MPC before changing its SD card.
2. Back up the existing **RubiKod - VST - X-TRIM** folder outside **VST2 Plugins**.
3. Extract the MPC ZIP and copy the complete inner folder **RubiKod - VST - X-TRIM** to **VST2 Plugins** at the root of your SD/USB drive.
4. Safely eject, reconnect and restart the MPC completely. Select X-TRIM in the external instrument list.

Requires standalone MPC OS 3.10.1 or later with External Plugin Support enabled (Preferences → Enhancements (Beta) → Enable Enhancements). ARM32 and ARM64 libraries included. Not compatible with MPC Sample; no desktop VST3 or AU build.

## Technical validation

| Test | Result |
|---|---|
| SDK 1.2 | Unmodified framework and tools; native, ARM32, ARM64 builds |
| Official SDK host at 44.1 kHz and 96 kHz | 19 PASS, 0 WARN, 0 FAIL at each configuration |
| Full bank comparison vs. 1.5.0 | 612 presets, same compiler, bit-identical in the tested scenarios |
| Q-Links | Mapping unchanged; 67 mapped slots target their own parameters in VST tests |
| Physical MPC | Creator reports successful use on MPC OS 3.11; broader validation remains ongoing |

MPC hardware behavior cannot be guaranteed from computer tests alone.

## Release history and known issue

- **1.6.0** — current release, creator-tested.
- **1.5.0** — withdrawn. A host-level incident was reported: audio continued, but track management and Q-Links became unresponsive, including effects on Hype. The touchscreen keyboard was suspected; removing it coincides with improved behavior, but the root cause has not been established. [Technical issue #1](https://github.com/audiomyweb/rubikod-xtrim/issues/1).
- **1.3** — earlier stable reference on [MÜSSLIN](https://www.musslin.com/laboratoire?lang=en#xtrim-13).

Historical Orbital v1.2 assets and release notes remain in this repository for reference. Compiled downloads are now also available in downloads/; this repository does not publish the source code.

## About the creator / Collaborations

**Yannick Muslin — MÜSSLIN / RubiKod Records.** Independent electronic music producer and creative prototyper, exploring music technology, sound design and SDK-based tools. Open to paid sound design, product testing, creative prototyping and other professional collaborations.

[Professional portfolio / Collaborations](https://www.musslin.com/collaborations) · [Portfolio français](https://www.musslin.com/collaborations-fr) · [Deutsches Portfolio](https://www.musslin.com/collaborations-de)

## Support

[Optional PayPal contribution](https://www.paypal.com/paypalme/YannickMusslin) · [MÜSSLIN](https://www.musslin.com)

Creative direction: **MÜSSLIN / RubiKod Records**. Independent AI-assisted development based on the inMusic MPC Plugin Builder SDK. Not endorsed by inMusic. The SDK's MIT notice and third-party notices are preserved in the package.

