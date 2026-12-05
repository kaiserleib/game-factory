---
name: android-toolchain
description: Where the Android SDK and a usable JDK live on the user's Mac, and the env needed to build
metadata:
  type: reference
---

The Android SDK is installed via Homebrew at `/opt/homebrew/share/android-commandlinetools` (not `~/Library/Android/sdk`, and there is no Android Studio). `ANDROID_HOME` is unset in the shell and `adb` is not on PATH.

Capacitor 8 needs JDK 21, and Gradle 8.14 fails on anything newer than 24. Homebrew's `openjdk` is now 27 (fails with "Unsupported class file major version 71"), so use `openjdk@21` (installed 2026-12-03).

Build Android from the game's `android/` directory:
`ANDROID_HOME=/opt/homebrew/share/android-commandlinetools JAVA_HOME=$(brew --prefix openjdk@21)/libexec/openjdk.jdk/Contents/Home ./gradlew assembleDebug` (verified 2026-11-22 on Captain Blastroid).

**How to apply:** before saying a toolchain is missing, check Homebrew paths and sibling repos' `local.properties`. Related: [[store-release]].
