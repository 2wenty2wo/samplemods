# Card Reader for MPC

> **Card Reader for MPC is now part of [SampleSync](https://uniqid-industries.github.io/samplesync/).** It does everything this app does, and also copies samples from your phone to the MPC. This app no longer gets updates.
>
> SampleSync is a separate app, so install it and then remove this one. Unlike this app, it can write to the card: it adds and moves samples in its own folder, and never overwrites or deletes a sample.

An Android app that reads the SD card of an Akai MPC Sample over the USB cable. Play your exports, share them, or pick them directly in another app's upload screen, without taking the card out.

<img src="docs/screenshot.png" width="300" alt="The app, connected: shortcut buttons, a list of exports with share buttons, and a player at the bottom">

*The files in this screenshot are made up.*

- **Exports, newest first**, plus shortcuts to Projects, Samples, Expansions and the whole card.
- **Preview** audio straight from the MPC.
- **A source in Android's file picker:** apps that use the standard picker can open files from the MPC. There is no copying first.
- **Read-only:** the app has no code to write, rename or delete anything on the MPC, and it installs nothing there.
- Wi-Fi and mobile data stay on.

This is a personal project. It has been tested with one MPC Sample (firmware 1.4) and one phone (Pixel 9a, Android 17).

## You need

- An MPC Sample with **Developer Mode** on. That turns on the SSH login the app uses.
- An Android phone with Android 15 or later that supports USB network adapters (CDC NCM).
- A USB-C data cable.

> **Developer Mode has no password.** Any device you connect to the MPC over USB can then read and change everything on it. Only connect devices you trust.

## Install

1. On your phone, download the APK from the [latest release](https://github.com/bartvw/CardReaderForMPC/releases/latest).
2. Open it, and allow your browser or file manager to install apps if Android asks.

The app isn't in the Play Store and doesn't update itself. To check the download, compare its SHA-256 with the one in the release notes. All releases are signed with the certificate that has this SHA-256 fingerprint:

`df3aa8a697bc4261af5c25174ddb75822e854891f7eb86134530d683ab439bb9`

## Use

1. Connect the MPC to the phone. If the app can't find it, save your project and restart the MPC with the cable plugged in.
2. Open the app, and allow access to nearby devices if Android asks.
3. Tap a file to play it, or **SHARE** to send it to another app. In a file picker, choose **Card Reader for MPC** as the source.

Keep the cable connected until an upload is finished.

## Build

You need Docker, and `adb` to install the app. An app you build yourself has a different signing key, so remove the release version first.

1. Download the two Android SDK packages named in [toolchain/SHA256SUMS](toolchain/SHA256SUMS) from `https://dl.google.com/android/repository/` into `toolchain/dl/`. By using them you accept the [Android SDK license](https://developer.android.com/studio/terms).
2. Then:

```sh
docker build --platform linux/amd64 -t mpc-exports-build toolchain/
sh test/run-test.sh    # must print ALL PASS
sh build.sh            # makes out/mpc-exports.apk
adb install -r out/mpc-exports.apk
```

The first build creates your own signing key in `keys/`. Keep it private and back it up: without it you can't update an installed app.

The build uses only Ubuntu's signed package archive and Google's SDK, both pinned. It doesn't use Gradle or Maven, and the build and tests themselves run without network access.

## How it works

The MPC's USB connection includes a network adapter. The app asks Android for that network without requiring internet access, so the phone keeps using Wi-Fi or mobile data for everything else, and then reads files over SFTP. It remembers the MPC's SSH host key and stops if it changes.

## License

[MIT](LICENSE). The built app also contains JSch and Bouncy Castle; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Not affiliated with or endorsed by Akai Professional or inMusic. Akai and MPC are trademarks of their respective owners, used here only to say what the app works with.
