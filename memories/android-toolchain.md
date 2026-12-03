---
name: android-toolchain
description: Where the Android SDK and a usable JDK live on the user's Mac, and the env needed to build
metadata:
  type: reference
---

The Android SDK is installed via Homebrew at `/opt/homebrew/share/android-commandlinetools` (not `~/Library/Android/sdk`, and there is no Android Studio). `ANDROID_HOME` is unset in the shell and `adb` is not on PATH.

Default `java` is 17; Capacitor 8 needs 21+. Homebrew `openjdk` (24) works.

Build Android from the game's `android/` directory:
`ANDROID_HOME=/opt/homebrew/share/android-commandlinetools JAVA_HOME=$(brew --prefix openjdk)/libexec/openjdk.jdk/Contents/Home ./gradlew assembleDebug` (verified 2026-11-22 on Captain Blastroid).

**How to apply:** before saying a toolchain is missing, check Homebrew paths and sibling repos' `local.properties`. Related: [[store-release]].
