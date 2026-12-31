# Contributing to Sample Mods

## Recommended: Submit a pull request

Use GitHub’s web editor to add or update a listing. There’s nothing to install, and **you’ll be credited as a contributor once your pull request (PR) is merged.**

Prefer not to edit files? Use an issue form to suggest a project, report a correction or share a boot result. Both routes require a free GitHub account.

| What you want to do | Where to start |
| --- | --- |
| **Open a pull request (recommended)** | [Submit a project](https://samplemods.com/submit/) or choose **Edit this page** on an existing listing |
| Suggest an MPC Sample project | [Suggest a project](https://github.com/2wenty2wo/samplemods/issues/new?template=new-entry.yml) |
| Request a correction or removal, or report a broken link | [Fix or update a listing](https://github.com/2wenty2wo/samplemods/issues/new?template=change-entry.yml) |
| Report whether a project started with a launcher | [Did it boot?](https://github.com/2wenty2wo/samplemods/issues/new?template=boot-report.yml) |

If a project itself crashes or needs support, contact its maker through the project’s website or repository. Use the forms above for changes to the catalog.

## Before you submit a project

1. **Check for an existing listing.** Search [Sample Mods](https://samplemods.com/) and [open pull requests](https://github.com/2wenty2wo/samplemods/pulls) by project name and repository. Check the download links too. If a listing already covers the project, suggest an update instead of a second entry.
2. **Show how it relates to the MPC Sample.** Link to the maker’s README, release notes or installation instructions in the download and quote the line naming the MPC Sample or its firmware. “MPC standalone” alone isn’t enough. For a guide or tool, link to the part that explains how to use it with the Sample.
3. **Separate support from testing.** Tell us what you tested and which versions you used. If you used an emulator, name it and say what worked. Only describe a project as tested on MPC Sample hardware if it ran on the device.

Free, paid and closed-source projects are welcome. Choose either an issue form or a pull request (PR) for the same change, not both.

## Report a boot result

Choose **Did it boot? Tell us** on the project page or use the [boot report form](https://github.com/2wenty2wo/samplemods/issues/new?template=boot-report.yml). Include the project URL or ID, launcher, firmware and whether it booted. Add project and launcher versions if known. Choose **Not sure** rather than guessing the firmware.

A new result for firmware 1.3 or 1.4 can generate a PR for review. A conflicting report needs a maintainer’s review. If the result is already listed, no change is needed.

<details>
<summary>Prefer to edit a launcher listing directly?</summary>

Edit the launcher’s file: [SampleBoot](data/tools/sampleboot/tool.yaml), [MP Selector](data/tools/mpselector/tool.yaml), [HS Boot](data/tools/hs-boot/tool.yaml) or [Antonio the Bouncer](data/tools/atb/tool.yaml). Use the project’s catalog ID, not its display name. Merge these lines into the existing lists rather than replacing them or repeating a key.

```yaml
compatible:
  - example-project
compatible_firmware:
  # Replace this comment with a source link or boot report number.
  example-project: [1.4]
```

Use `no_boot` for a confirmed failure on a specific firmware line for an already listed project. Don’t add a project to `compatible` solely because a boot failed. Leave untested versions out and use the form if your result contradicts an existing one.

</details>

## Add or edit a listing on GitHub

1. On the [Submit page](https://samplemods.com/submit/), paste the project URL and pick a section. You can also pick a blank template. For a correction, choose **Edit this page** on the existing listing.
2. Check the proposed filename and fill in the YAML. If the filename contains `your-id`, replace it with a short, unique ID using lowercase letters, numbers and hyphens, such as `beat-clock`. Keep an existing ID when correcting a listing.
3. Preview the changes, choose **Propose changes** and open a PR against `main`. Describe the change and link to the evidence. Check the **Catalog PR checks** result on the PR. If you used the web editor, write “Edited on GitHub; checks left to CI” in the PR description. Leave any local test box unchecked unless you ran the tests yourself.

### Choose a section

| Section | Use it for | File |
| --- | --- | --- |
| Mods | Adds features while the stock app keeps running | `data/mods/<id>/mod.yaml` |
| Apps | Replaces or stops the stock app for the session | `data/apps/<id>/app.yaml` |
| Knob FX | Effects loaded by stock Custom Plug-In Support | `data/knob-fx/<id>/knob-fx.yaml` |
| Plugins | Instruments or effects loaded inside another app | `data/plugins/<id>/plugin.yaml` |
| Games | Games and game runtimes | `data/games/<id>/game.yaml` |
| Tools | Launchers, converters and companion utilities | `data/tools/<id>/tool.yaml` |
| Guides | Tutorials and references for the MPC Sample | `data/guides/<id>/guide.yaml` |
| Developer | SDKs, libraries and platform sources | `data/dev/<id>/dev.yaml` |

### Write the entry

The folder supplies the ID and section. Don’t put `id`, `section` or `category` in the YAML. Use the starter for the section you chose. This example is for a Mod:

```yaml
name: Beat Clock
description: Shows the current beat while the stock MPC Sample app is running.
author: example-maker
repo: example-maker/beat-clock
install: sd-card
runs_on: [device]
status: experimental
```

- **Name and author:** Use the product name and credit its maker, even if you’re submitting it for someone else. Describe what it does in one or two sentences. For maker profiles, see [Maker profiles](docs/makers.md).
- **Project link:** Use `repo: owner/repository` for GitHub or `website` with the full project URL if there’s no repository. For GitHub projects, the README and releases sync automatically. Use `readme_path: ports/mpc-sample/README.md` if the relevant guide lives elsewhere in the repository. Without a repository, you can add `about.md` beside the YAML and supply `version` and `released` as quoted strings.
- **Price and source:** Set `price` to `free`, `paid` or `pay-what-you-want`. Set `source: closed` if a public repository only hosts downloads or documentation for closed-source software. For packs that combine open- and closed-source components, set `source: mixed` and explain the licence split in `note`.
- **Installation and platform:** Check `install` and `runs_on` against the maker’s instructions. For example, a browser tool that needs no installation uses `install: none` and `runs_on: [browser]`. Leave out either field if you’re unsure.
- **Hardware and firmware:** Use `status: experimental` for device software without a documented MPC Sample hardware test. Only list firmware the maker supports. Quote the source in a YAML comment. Use `install: sd-card` for files copied to the card, even if a browser helps install them.
- **Related projects:** Use `requires` for another project that must be installed and `based_on` for a fork that runs instead of the original. Both take lists of catalog IDs. Reserve `compatible` for launchers.
- **Compatible FX:** For a plugin that offers a choice of companion panels, list the supported Knob FX IDs in `compatible_fx`. Each effect links back automatically. Keep the host app in `hosts`.

**Knob FX** use `install: sd-card`, `runs_on: [device]` and tags including `knob-fx` and `effect`. The stock minimum is `firmware: 1.4.0+` unless the maker requires a newer version. Describe the normal and Shift controls when documented. The catalog can read control labels from supported ZIPs. You don’t need to upload a ZIP or type out a manifest.

If the maker distributes an effect for the Sample but the instructions don’t mention it, link the maker’s download for review. A maintainer can check the ARM64 effect and its [knob mappings](https://github.com/inmusic-software/mpc-plugin-builder-sdk/blob/main/docs/knob-fx.md) for an experimental listing. This is not a hardware test.

**Plugins** list the host app IDs, for example `hosts: [melodee-sample]`. Leave `firmware` off the plugin. The host app lists the firmware it supports.

See the [entry schema](schema/mod.yaml) for all fields. If a project moves or changes its ID, use `redirect_from: [old-id]` and update references rather than keeping two listings.

### Downloads

For a project with one GitHub release page, leave out `downloads`. The default button follows the synced release. Check that the maker actually provides the advertised file.

Related downloads can share a page if they install the same way and have the same compatibility. Show how each one relates to the MPC Sample. Give each button a label and choose **one** method: a release tag prefix and asset pattern, a file path, or a fixed `url`. For example:

```yaml
downloads:
  - label: Echo — MPC ZIP
    release_prefix: Echo-v
    asset_pattern: "*-mpc.zip"
  - label: Delay — MPC ZIP
    path: downloads/delay-*-mpc.zip
```

The first button selects one matching ZIP from a stable release such as `Echo-v1.2.3`. The second selects a ZIP in `downloads/`. For a ZIP at the repository root, use just the filename. Replace only the three-part version (`1.2.3`) with `*`, keeping any `v` or `V`: `Delay-v1.2.3-portable.zip` becomes `Delay-v*-portable.zip`. Automatic buttons appear after the first successful sync. If a fixed GitHub link must point to a particular version, add `pin_reason` beside `url` explaining why.

## Add images or videos

Use media you have permission to publish. Show a publicly released build.

- **Maker artwork (all projects):** You can use the maker’s own product artwork for any project. Credit the maker and source in `data/media-sources.json` and identify the image as “artwork” or a “render” in `note`. Never present it as a screenshot or evidence of hardware testing. Don’t delay a merge for a capture when credited artwork is available. Replace the artwork with genuine captures when you can.
- **MPC Sample screenshots:** Use a native 320×240 capture from MPC Sample hardware or an emulator running MPC Sample firmware. Credit the source and name the emulator if used. An emulator capture does not establish hardware testing. Don’t use another MPC’s touchscreen.
- **Desktop and browser interfaces:** Keep screenshots and maker artwork at their native resolution. This includes interactive guides. Don’t resize these images to 320×240.
- Don’t use unofficial mockups or cropped video frames.
- Save screenshots and artwork as WebP files in the entry’s `screenshots/` folder. Aim for 500 KB or less per image.
- Number files in display order. The first image becomes the catalog card. For Knob FX captures, use `01-knob-fx.webp` and `02-shift-controls.webp`. Skip the second image if it’s identical.
- Credit each image in `screenshots/` under the entry ID in [media-sources.json](data/media-sources.json). Use a path relative to the entry, such as `screenshots/01-splash.webp`, and include the source, repository (if applicable) and any relevant notes. Put an optional logo such as `logo.svg` beside the YAML.
- Add YouTube videos under `videos`, with a descriptive `title` and a YouTube `url` for each. Don’t list the same video twice. For automatic matching, `youtube_watch` takes a channel ID starting with `UC` and title keywords, not a channel handle.

## Working locally

Use Node.js 24, npm and Python 3. From the repository root, run `npm ci` once to install dependencies.

| Change | Checks to run |
| --- | --- |
| Catalog data | `npm run validate` |
| Every PR prepared locally | `npm test` |
| Site code or new media | `npm run check` and `npm run build` as well |

PR checks also build the production site and check local links, fragments and media. Warnings fail the type check. Put new JavaScript tests in `scripts/*.test.js` and Python tests in `scripts/test_*.py` for automatic discovery.

For UI changes, follow the [theme guide](docs/theme-spec.md) and include desktop and 390px-wide previews in the PR.

**Commit source files only.** Don’t edit synced files (`data/github.json`, `data/health.json`, `data/readme/`, `data/contributors.json`, `data/watch.json`, `data/compat.json`) or commit build output (`src/lib/catalog-meta.json`, `src/lib/data.json`, `src/lib/server/details.json`, `static/catalog.json`, `static/media/`). If those appear in your changes, leave them out of the PR.