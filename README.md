<!-- Generated from catalog.json. See CONTRIBUTING.md. -->
# Awesome Run Anything Anywhere

Within each category, projects with verified data are ranked by stars (65%, diminishing returns without a cap) and latest default-branch commit (35%, 90-day half-life). Unscored projects follow. Active indicates development, not compatibility.

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![Link check](https://github.com/devinhurry/awesome-run-anything-anywhere/actions/workflows/links.yml/badge.svg)](https://github.com/devinhurry/awesome-run-anything-anywhere/actions/workflows/links.yml)

> A curated map of projects that make software run on hardware or operating systems it was not built for.

**English** · [简体中文](README.zh-CN.md)

This list covers the practical routes between CPU architectures, operating-system families, and the PC/console boundary: API compatibility layers, binary translation, full-system emulation, graphics translation, virtual machines, browser sandboxes, static recompilation, and native ports.

The list is deliberately opinionated. It favours projects that are usable today, records the limits that decide whether a route works, and labels experiments instead of presenting them as finished products. This list covers **91 projects**: the original 78 were checked against primary sources on **2026-10-24**, DroidDeck on **2026-10-31**, Hydroid on **2026-11-04**, PlayCover, vphone-aio, and Hookshot on **2026-11-07**, steamac, Henge, and wxa-runner on **2026-11-08**, S2Arm on **2026-11-09**, and wasmdroid on **2026-12-17**. mina-recomp and Bakugan: Battle Brawlers iOS Recomp were checked against project sources on **2026-12-18**. OPPO Pad Mini macOS was checked against project sources on **2026-12-21**.

If you are here for the headline routes — Windows games on Apple silicon, Android apps on macOS and iOS, macOS on iPhone/iPad, Switch 1 games on PC/Android/PS5 and native Mac/iPhone/iPad ports, native PC and iPhone ports of Switch 2 Ocarina of Time, retro consoles on iOS, PS5 Linux and PS5 RetroArch, or GBA on everything — start with the [matrix](#guest--host-matrix), then browse [by guest](#by-guest) or [by host](#by-host).

## Contents

- [Scope](#scope)
- [How to read this list](#how-to-read-this-list)
- [Guest → host matrix](#guest--host-matrix)
- [By guest](#by-guest)
- [By host](#by-host)
- [Technology routes](#technology-routes)
  - [Compatibility layers](#compatibility-layers)
  - [Binary translation and userspace emulation](#binary-translation-and-userspace-emulation)
  - [Graphics API translation](#graphics-api-translation)
  - [Virtual machines and full-system emulation](#virtual-machines-and-full-system-emulation)
  - [Browser and WebAssembly](#browser-and-webassembly)
  - [Game console and computer emulators](#game-console-and-computer-emulators)
  - [Game engine reimplementations](#game-engine-reimplementations)
  - [Static recompilation and native ports](#static-recompilation-and-native-ports)
- [Legal and practical notes](#legal-and-practical-notes)
- [Contributing](#contributing)

## Scope

**Included**

- Running Windows, Linux, macOS, iOS, Android, DOS, console software, and WeChat Mini Programs on a different host.
- CPU translation between x86, Arm, RISC-V, PowerPC, and WebAssembly.
- API translation for graphics, audio, input, and operating-system services.
- Virtual machines, emulators, static recompilers, and source-port projects that recreate the original runtime.
- Commercial and closed-source tools when they define the state of the art.
- Experimental and discontinued projects when they are historically important or still uniquely useful.

**Not included**

- Ordinary application containers, remote desktop, and cloud-streaming services.
- Storefronts, launchers, and compatibility-rating databases.
- DRM removal, anti-cheat bypasses, and piracy tools.
- Projects that only redistribute games, firmware, BIOS files, or keys.

## How to read this list

Each entry gives the guest, the host, the mechanism, and the main limitation.

| Label | Meaning |
| --- | --- |
| **Mature** | Widely used and stable for the stated route; compatibility still varies by app. |
| **Active** | Maintained and improving, but compatibility or platform support is uneven. |
| **Experimental** | Early-stage, limited titles or features, and expected breakage. |
| **Legacy** | Discontinued, deprecated, or superseded; still useful for preservation or comparison. |
| **Proprietary** | Closed-source or commercial. Free trials may exist. |

The route is written as **guest → host**. A route can combine tools; for example, *Windows app → Linux on Arm* usually means Wine plus FEX or Box64. The matrix lists the shortest well-known combination, not every possible stack.

## Guest → host matrix

[Full source and destination matrix](MATRIX.md). The compact tables below provide curated examples and platform-specific notes.

### Desktop, mobile, and browser hosts

A name means a practical route exists. *Italic* means the route is experimental or limited. `—` means no established route in this list.

| Guest | Windows | Linux | SteamOS | macOS | iOS / iPadOS | Android | Browser |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Windows x86/x64 | Native; Prism on Arm | Wine, Proton, CrossOver | Proton, Wine | CrossOver, Wine + Rosetta, GPTK, Parallels, VMware, UTM, steamac | — | Winlator, Boxedwine, DroidDeck | v86, CheerpX, JSLinux (older Windows) |
| Linux x86/x64 | WSL2, VirtualBox | Native | Native | UTM, Lima, VirtualBox, steamac (games via FEX) | iSH, UTM SE | DroidDeck | v86, JSLinux, CheerpX |
| Linux arm64 | WSL2 | Native | — | UTM, Lima, VirtualBox, steamac (SteamOS) | UTM SE, LinPad | DroidDeck | — |
| SteamOS | *VirtualBox, QEMU* | *QEMU/KVM* | Native | steamac (ARM64), *UTM, QEMU* | — | *SteamOSforAlioth* | — |
| macOS apps | — | Darling | — | Native; Rosetta 2 for Intel apps | *Henge (full macOS guest)* | — | — |
| iOS apps (early) | touchHLE | touchHLE | — | touchHLE | Native (old apps only) | touchHLE | — |
| iOS apps (modern) | — | — | — | PlayCover (Apple silicon) | Native | — | — |
| iOS system (virtual iPhone) | — | — | — | *vphone-aio (Apple silicon)* | — | — | — |
| Android apps | — | Waydroid, redroid | *Waydroid (Distrobox)* | Mac.apk, UTM (Android VM) | Husk | Native | *wasmdroid* |
| WeChat Mini Programs | — | — | — | — | — | — | [Withdrawn](#wxa-runner) |
| DOS, Windows 3.x–9x | DOSBox-X | DOSBox-X | DOSBox-X | DOSBox-X | — | — | v86, JSLinux |
| GB / GBC / GBA | mGBA, RetroArch | mGBA, RetroArch | mGBA, RetroArch | mGBA, RetroArch | RetroArch, Delta | mGBA, RetroArch | — |
| Nintendo DS | melonDS, RetroArch | melonDS, RetroArch | melonDS, RetroArch | melonDS, RetroArch | RetroArch, Delta | melonDS, RetroArch | — |
| Nintendo 3DS | Azahar | Azahar | Azahar | Azahar | — | Azahar | — |
| Nintendo 64 | RetroArch; Zelda64Recomp | RetroArch; Zelda64Recomp | RetroArch; Zelda64Recomp | RetroArch; Zelda64Recomp | RetroArch, Delta | RetroArch | — |
| GameCube / Wii | Dolphin | Dolphin | Dolphin | Dolphin | — | Dolphin | — |
| Wii U | Cemu | Cemu | Cemu | *Cemu* | — | — | — |
| Switch 1 | Ryujinx, Eden, *SavageWindRecomp (BOTW)* | Ryujinx, Eden, *SavageWindRecomp (BOTW)* | Ryujinx, Eden | Ryujinx, Eden, nxnative, NX2Apple, MacNativeGames, *S2Arm* | *nxnative, NX2Apple, S2Arm, Touchable, MacNativeGames* | Eden | — |
| Switch 2 | *Hookshot (Ocarina of Time)* | *Hookshot (Ocarina of Time)* | *Hookshot (Ocarina of Time)* | nxnative, NX2Apple, *MacNativeGames (selected experimental titles)* | *S2Arm (Ocarina of Time and Donkey Kong Bananza, iPhone)*, *NX2Apple (selected iPhone/iPad reports)* | — | — |
| PS1 / PS2 | DuckStation, PCSX2, RetroArch | DuckStation, PCSX2, RetroArch | DuckStation, PCSX2, RetroArch | DuckStation, PCSX2, RetroArch | RetroArch (PS1) | NetherSX2, RetroArch (PS1) | — |
| PS3 | RPCS3 | RPCS3 | RPCS3 | RPCS3 | *Bakugan Recomp (one title)* | — | — |
| PS4 | shadPS4 | shadPS4 | shadPS4 | shadPS4 | *Husk (experimental)* | — | — |
| PS5 | *KytyPS5, SharpEmu* | *KytyPS5, SharpEmu* | *KytyPS5, SharpEmu* | *KytyPS5, SharpEmu* | — | — | — |
| PlayStation Vita | Vita3K | Vita3K | Vita3K | Vita3K | — | Vita3K | — |
| Sega Dreamcast | Flycast | Flycast | Flycast | Flycast | — | Flycast | — |
| Xbox / Xbox 360 | xemu, Xenia; recomp ports | xemu, Xenia; recomp ports | xemu, Xenia; recomp ports | xemu; recomp ports | — | — | — |
| WebAssembly | Wasmtime | Wasmtime | Wasmtime | Wasmtime | — | — | Native |

### Device-specific bare-metal hosts

| Guest | Hardware | Route |
| --- | --- | --- |
| macOS 27.3 | OPPO Pad Mini (OPD2515) | *[OPPO Pad Mini macOS](#oppo-pad-mini-macos)* |

### Console hosts

These routes require homebrew, a jailbreak, or both. They are not supported by the platform vendors.

| Guest | Switch 1 (homebrew) | PS5 (jailbroken)  | PS Vita (homebrew) |
| --- | --- | --- | --- |
| macOS ARM64 games | — | — | *mina-recomp (Mina the Hollower only)* |
| GBA / GBC / GB | mGBA, RetroArch | PS5 RetroArch (mGBA core) | — |
| Nintendo DS | RetroArch (core-dependent) | — | — |
| Nintendo 3DS | — | — | — |
| Nintendo 64 | RetroArch (core-dependent) | — | — |
| Sega Dreamcast | Flycast | — | — |
| Switch 1 | Native | *ProsperoEden* | — |
| PS1 / PS2 | RetroArch (PS1) | PS5 RetroArch (LRPS2) | — |
| PlayStation Vita | — | — | — |
| PSP | RetroArch (core-dependent) | RetroArch (core-dependent) | — |
| Linux | Switchroot L4T Linux, Lakka | ps5-linux | — |
| Windows | *Box64 + Wine via Switchroot Linux* | *Steam/Proton via ps5-linux* | — |
| Android | Switchroot Android | *Hydroid (arm64 games)* | — |

## By guest

Start from the software you want to run. Each host is followed by the projects that provide that route; the [technology routes](#technology-routes) below contain the full entries.

| Guest | Hosts and projects |
| --- | --- |
| Windows x86/x64 | **Windows:** native; Arm uses [Windows on Arm emulation](#windows-on-arm-x86x64-emulation), [redalert2-recomp](#red-alert-2-recomp), [nfsu2-recompiled](#need-for-speed-underground-2-recompiled)<br>**Linux:** [wine](#wine), [Proton](#proton), [CrossOver](#crossover), [hangover](#hangover), [FEX](#fex), [box64](#box64), [redalert2-recomp](#red-alert-2-recomp)<br>**macOS:** [CrossOver](#crossover), [wine](#wine), [Game Porting Toolkit](#game-porting-toolkit), [Rosetta 2](#rosetta-2), [Parallels Desktop](#parallels-desktop), [VMware Fusion](#vmware-fusion), [UTM](#utm), [steamac](#steamac) (Proton + FEX), [redalert2-recomp](#red-alert-2-recomp)<br>**Android:** [winlator](#winlator), [Boxedwine](#boxedwine), [DroidDeck](#droiddeck); *[rise-of-the-tomb-raider-android-aot](#rise-of-the-tomb-raider-android-aot) (one title)*; *[shadow-of-the-tomb-raider-android](#shadow-of-the-tomb-raider-android-aot) (one title)*, [nfsu2-recompiled](#need-for-speed-underground-2-recompiled), [BatmanArkhamCityRecomp](#batman-arkham-city-recomp)<br>**Browser:** [v86](#v86), [cheerpx-meta](#cheerpx), [JSLinux](#jslinux)<br>**SteamOS:** [Proton](#proton), [wine](#wine)<br>**iOS / iPadOS:** [Madeira](#madeira), [iDeck](#ideck), [BCD Games](#bcd-games), [playport](#playport), [Porthole](#porthole), *[WineGlass](#wineglass) (limited scope)*, *[recomp-kit](#recomp-kit) (limited scope)*, *[populous-recomp](#populous-recomp) (limited scope)*, [projectreach](#halopad)<br>**macOS (Apple silicon):** [Whisky](#whisky), [krun-gaming](#krun-gaming), [decanter](#decanter-arnavbonigala), [apple-silicon-port-factory](#apple-silicon-port-factory-aspf), [recomp-kit](#recomp-kit), [populous-recomp](#populous-recomp), [projectreach](#halopad) |
| Linux x86/x64 | **Windows:** [WSL](#wsl), [VirtualBox](#virtualbox)<br>**macOS:** [UTM](#utm), [lima](#lima), [VirtualBox](#virtualbox), [qemu](#qemu), [steamac](#steamac) (games via FEX)<br>**iOS / iPadOS:** [ish](#ish), [UTM](#utm)<br>**Android:** [DroidDeck](#droiddeck)<br>**Browser:** [v86](#v86), [JSLinux](#jslinux), [cheerpx-meta](#cheerpx)<br>**Switch:** [Lakka](#lakka)<br>**PS5:** [ps5-linux-loader](#ps5-linux)<br>**SteamOS:** native<br>**macOS (Apple silicon):** [Apple Virtualization (Linux)](#apple-virtualization-linux): x86-64 user programs in Arm Linux; no 32-bit support claimed. |
| Linux arm64 | **Windows:** [WSL](#wsl)<br>**macOS:** [UTM](#utm), [lima](#lima), [VirtualBox](#virtualbox), [steamac](#steamac) (SteamOS)<br>**iOS / iPadOS:** [UTM](#utm), *[LinPad](#linpad-os) (iPadOS-only pre-release)*<br>**Android:** [DroidDeck](#droiddeck)<br>**Switch:** [Lakka](#lakka)<br>**PS5:** [ps5-linux-loader](#ps5-linux)<br>**SteamOS:** —<br>**macOS (Apple silicon):** [Apple Virtualization (Linux)](#apple-virtualization-linux)<br>**Apple Silicon Macs:** [Aurora Silicon](#aurora-silicon) (native boot; beta) |
| SteamOS | **Windows:** *[VirtualBox](#virtualbox), [qemu](#qemu)*<br>**Linux:** *[qemu](#qemu)*<br>**SteamOS:** native<br>**macOS:** [steamac](#steamac) (ARM64), *[UTM](#utm), [qemu](#qemu)*<br>**Android (alioth):** *[SteamOSforAlioth](#steamosforalioth)* |
| macOS | **macOS:** native; Intel apps via [Rosetta 2](#rosetta-2)<br>**Linux:** [darling](#darling)<br>**iOS / iPadOS:** *[Henge](#henge) (full macOS guest)*, *[CyPort](#cyport) (limited scope)*, [agepad](#agepad)<br>**SteamOS:** —<br>**PS Vita (homebrew, one title):** *[mina-recomp](#mina-recomp)*<br>**OPPO Pad Mini (OPD2515):** *[OPPO-Pad-Mini-macOS-Release](#oppo-pad-mini-macos)*<br>**Linux on Arm64:** [xnulinux](#xnulinux) (ARM64 host; macOS userspace only) |
| PC | **iOS / iPadOS:** [sts2-ios](#slay-the-spire-2-ios) |
| iOS apps (early) | **Windows:** [touchHLE](#touchhle)<br>**macOS:** [touchHLE](#touchhle)<br>**Android:** [touchHLE](#touchhle)<br>**Linux:** [touchHLE](#touchhle)<br>**iOS / iPadOS:** native (old apps only)<br>**SteamOS:** — |
| iOS apps (modern) | **macOS (Apple silicon):** [PlayCover](#playcover)<br>**iOS / iPadOS:** native |
| iOS system (virtual iPhone) | **macOS (Apple silicon):** *[vphone-aio](#vphone-aio)* |
| Android | **Linux:** [waydroid](#waydroid), [redroid-doc](#redroid), [libhybris](#libhybris), *[apksim](#apksim) (headless Docker UI tests)*<br>**macOS:** [Mac.apk](#macapk), [UTM](#utm), *[apksim](#apksim) (Apple silicon)*<br>**iOS / iPadOS:** [Husk](#husk)<br>**Switch:** Switchroot Android (no separate entry)<br>**PS5:** *[Hydroid](#hydroid) (arm64 games)*<br>**SteamOS:** *[waydroid](#waydroid) via Distrobox*<br>**Browser:** *[wasmdroid](#wasmdroid)* |
| WeChat Mini Programs | No current route listed; [wxa-runner](#wxa-runner) was withdrawn. |
| DOS / Windows 3.x–9x | **Windows:** [dosbox-x](#dosbox-x)<br>**Linux:** [dosbox-x](#dosbox-x)<br>**macOS:** [dosbox-x](#dosbox-x)<br>**Browser:** [v86](#v86), [JSLinux](#jslinux)<br>**SteamOS:** [dosbox-x](#dosbox-x)<br>**iOS / iPadOS:** *[UTM SE](#utm) (DOS system emulation)*; [RetroArch](#retroarch), [Provenance](#provenance) (DOS only) |
| GB / GBC / GBA | **Windows:** [mgba](#mgba), [RetroArch](#retroarch)<br>**Linux:** [mgba](#mgba), [RetroArch](#retroarch)<br>**macOS:** [mgba](#mgba), [RetroArch](#retroarch)<br>**Android:** [mgba](#mgba), [RetroArch](#retroarch)<br>**iOS / iPadOS:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**Switch:** [mgba](#mgba), [RetroArch](#retroarch)<br>**PS5:** [PS5_RetroArch](#ps5-retroarch)<br>**SteamOS:** [mgba](#mgba), [RetroArch](#retroarch) |
| Nintendo DS | **Windows:** [melonDS](#melonds), [RetroArch](#retroarch)<br>**Linux:** [melonDS](#melonds), [RetroArch](#retroarch)<br>**macOS:** [melonDS](#melonds), [RetroArch](#retroarch)<br>**Android:** [melonDS](#melonds), [RetroArch](#retroarch)<br>**iOS / iPadOS:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**Switch:** [RetroArch](#retroarch)<br>**SteamOS:** [melonDS](#melonds), [RetroArch](#retroarch) |
| Nintendo 3DS | **Windows:** [azahar](#azahar)<br>**Linux:** [azahar](#azahar)<br>**macOS:** [azahar](#azahar)<br>**Android:** [azahar](#azahar)<br>**SteamOS:** [azahar](#azahar)<br>**iOS / iPadOS:** [Folium](#folium); [Provenance](#provenance) (documented 3DS core, build and device restrictions apply) |
| Nintendo 64 | **Windows:** [RetroArch](#retroarch), [N64Recomp](#n64recomp), [Zelda64Recomp](#zelda64recomp) (native ports)<br>**Linux:** [RetroArch](#retroarch), [N64Recomp](#n64recomp), [Zelda64Recomp](#zelda64recomp) (native ports)<br>**macOS:** [RetroArch](#retroarch), [N64Recomp](#n64recomp), [Zelda64Recomp](#zelda64recomp) (native ports)<br>**Android:** [RetroArch](#retroarch)<br>**iOS / iPadOS:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [goldenpad](#goldenpad)<br>**Switch:** [RetroArch](#retroarch)<br>**SteamOS:** [RetroArch](#retroarch), [Zelda64Recomp](#zelda64recomp)<br>**macOS (Apple silicon):** [goldenpad](#goldenpad) |
| GameCube / Wii | **Windows:** [dolphin](#dolphin)<br>**Linux:** [dolphin](#dolphin)<br>**macOS:** [dolphin](#dolphin)<br>**Android:** [dolphin](#dolphin)<br>**SteamOS:** [dolphin](#dolphin)<br>**iOS / iPadOS:** *[dolphin-ios](#dolphinios) (JIT-dependent beta)* |
| Wii U | **Windows:** [Cemu](#cemu)<br>**Linux:** [Cemu](#cemu)<br>**macOS:** [Cemu](#cemu) (experimental)<br>**SteamOS:** [Cemu](#cemu) |
| Switch 1 | **Windows:** [Ryujinx](#ryujinx), [Eden](#eden), [SavageWindRecomp](#savagewindrecomp), [totk-pc-recomp](#totk-pc-recomp), [super-odyssey-pc-recomp](#super-odyssey-pc-recomp), [xc3-recomp](#xenoblade-chronicles-3-recomp), [PLARecomp](#pokémon-legends-arceus-recomp)<br>**Linux:** [Ryujinx](#ryujinx), [Eden](#eden), [SavageWindRecomp](#savagewindrecomp), [totk-pc-recomp](#totk-pc-recomp), [super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**macOS:** [Ryujinx](#ryujinx), [Eden](#eden), [nxnative](#nxnative), [NX2Apple](#nx2apple), [MacNativeGames](#macnativegames), *[S2Arm](#s2arm)*, [super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**Android:** [Eden](#eden), [BOTWRecompAndroid](#botwrecompandroid), [TOTKDroid](#totkdroid), [LASRecompAndroid](#lasrecompandroid)<br>**iOS / iPadOS:** [nxnative](#nxnative), [NX2Apple](#nx2apple), [Touchable](#touchable), [MacNativeGames](#macnativegames), *[S2Arm](#s2arm)*<br>**PS5:** [ProsperoEden](#prosperoeden)<br>**SteamOS:** [Ryujinx](#ryujinx), [Eden](#eden), [super-odyssey-pc-recomp](#super-odyssey-pc-recomp) |
| Switch 2 | **Windows:** [Hookshot](#hookshot), [OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**Linux:** [Hookshot](#hookshot), [OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**SteamOS:** [Hookshot](#hookshot), [OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**iOS / iPadOS:** *[S2Arm](#s2arm) (Ocarina of Time and Donkey Kong Bananza)*, *[NX2Apple](#nx2apple) (selected titles)*<br>**macOS:** [nxnative](#nxnative), [NX2Apple](#nx2apple), *[MacNativeGames](#macnativegames) (selected experimental titles)* |
| PS1 / PS2 | **Windows:** [duckstation](#duckstation), [pcsx2](#pcsx2), [RetroArch](#retroarch)<br>**Linux:** [duckstation](#duckstation), [pcsx2](#pcsx2), [RetroArch](#retroarch)<br>**macOS:** [duckstation](#duckstation), [pcsx2](#pcsx2), [RetroArch](#retroarch)<br>**Switch:** *[RetroArch](#retroarch) (PS1)*<br>**Android:** [NetherSX2-classic](#nethersx2-classic), [RetroArch](#retroarch) (PS1)<br>**PS5:** [PS5_RetroArch](#ps5-retroarch)<br>**SteamOS:** [duckstation](#duckstation), [pcsx2](#pcsx2), [RetroArch](#retroarch)<br>**iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance), [Folium](#folium) (PS1 only); *[Play-](#play) (PS2, JIT, outside the App Store)* |
| PS3 | **Windows:** [rpcs3](#rpcs3)<br>**Linux:** [rpcs3](#rpcs3)<br>**macOS:** [rpcs3](#rpcs3)<br>**iOS / iPadOS:** *[Bakugan Recomp](#bakugan-battle-brawlers-ios-recomp)*<br>**SteamOS:** [rpcs3](#rpcs3)<br>**FreeBSD:** [rpcs3](#rpcs3) |
| PS4 | **Windows:** [shadPS4](#shadps4), [GR2port](#gravity-rush-2-native-port), [driveclub-recomp](#driveclub-native-port), [SpartanPort](#spartanport), [GOW3rehooked](#gow3rehooked), [uncharted_pc](#uncharted_pc)<br>**Linux:** [shadPS4](#shadps4), [GR2port](#gravity-rush-2-native-port), [driveclub-recomp](#driveclub-native-port), [SpartanPort](#spartanport), [GOW3rehooked](#gow3rehooked)<br>**macOS:** [shadPS4](#shadps4), [bloodborne-mac](#bloodborne-native-for-mac), [PS4Recomp](#ps4recomp), [ps4-native-mac](#ps4-native), [GR2port](#gravity-rush-2-native-port), [driveclub-recomp](#driveclub-native-port), [gow3-macos-arm64](#god-of-war-iii-remastered-for-macos), [bloodborne_mac_port](#bloodborne-mac-port-rosetta-2)<br>**iOS / iPadOS:** *[Husk](#husk)*, [god-of-war-3-ios](#olympus-god-of-war-iii)<br>**SteamOS:** [shadPS4](#shadps4)<br>**Android:** [GR2port](#gravity-rush-2-native-port), [gow3_android_daedalus_fork](#god-of-war-iii--daedalus-android-fork), [Bloodborne-Android](#bloodborne-android)<br>**Switch 1 (homebrew):** [OlympusPort](#olympusport) |
| PS5 | **Windows:** [KytyPS5](#kytyps5), [sharpemu](#sharpemu)<br>**Linux:** [KytyPS5](#kytyps5), [sharpemu](#sharpemu)<br>**macOS:** [KytyPS5](#kytyps5), *[sharpemu-mac](#sharpemu-mac)*<br>**SteamOS:** *[KytyPS5](#kytyps5), [sharpemu](#sharpemu)* |
| PlayStation Vita | **Windows:** [Vita3K](#vita3k)<br>**Linux:** [Vita3K](#vita3k)<br>**macOS:** [Vita3K](#vita3k)<br>**Android:** [Vita3K](#vita3k)<br>**SteamOS:** [Vita3K](#vita3k) |
| Sega Dreamcast | **Windows:** [flycast](#flycast)<br>**Linux:** [flycast](#flycast)<br>**macOS:** [flycast](#flycast)<br>**Android:** [flycast](#flycast)<br>**Switch:** [flycast](#flycast)<br>**Xbox:** [flycast](#flycast)<br>**SteamOS:** [flycast](#flycast)<br>**iOS / iPadOS:** [Provenance](#provenance); *[iFly](#ifly) (Flycast-based iOS beta)* |
| Xbox / Xbox 360 | **Windows:** [xemu](#xemu), [xenia](#xenia), [XenonRecomp](#xenonrecomp), [UnleashedRecomp](#unleashedrecomp) (native ports)<br>**Linux:** [xemu](#xemu), [xenia](#xenia), [XenonRecomp](#xenonrecomp), [UnleashedRecomp](#unleashedrecomp) (native ports)<br>**macOS:** [xemu](#xemu)<br>**SteamOS:** [xemu](#xemu), [xenia](#xenia), [XenonRecomp](#xenonrecomp), [UnleashedRecomp](#unleashedrecomp) |
| Xbox 360 | **iOS / iPadOS:** *[NativeiOSPorts](#native-ios-ports) (selected titles)* |
| WebAssembly | **Windows:** [wasmtime](#wasmtime)<br>**Linux:** [wasmtime](#wasmtime)<br>**macOS:** [wasmtime](#wasmtime)<br>**Browser:** native<br>**SteamOS:** [wasmtime](#wasmtime) |
| NES / Famicom | **iOS / iPadOS:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**macOS:** [OpenEmu](#openemu) |
| SNES / Super Famicom | **iOS / iPadOS:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**macOS:** [OpenEmu](#openemu) |
| Virtual Boy | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Pokémon mini | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance) |
| Sega Master System / Game Gear | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Sega Genesis / Mega Drive | **iOS / iPadOS:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**macOS:** [OpenEmu](#openemu) |
| Sega CD / 32X | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Sega Saturn | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Sega SG-1000 | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance) |
| PlayStation Portable | **iOS / iPadOS:** [ppsspp](#ppsspp), [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Arcade | **iOS / iPadOS:** [MAME4iOS](#mame4ios) (MAME); [RetroArch](#retroarch) (available arcade cores) |
| Sega NAOMI / Atomiswave | **iOS / iPadOS:** *[iFly](#ifly) (beta)* |
| Atari 2600 / 5200 / 7800 | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Atari Jaguar | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance) |
| Atari Lynx | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Atari 8-bit computers | **iOS / iPadOS:** [Provenance](#provenance) |
| Neo Geo / Neo Geo CD | **iOS / iPadOS:** [RetroArch](#retroarch); [Provenance](#provenance) (Neo Geo only) |
| Neo Geo Pocket / Color | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu): upstream explicitly lists Neo Geo Pocket. |
| WonderSwan / Color | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance), [Folium](#folium)<br>**macOS:** [OpenEmu](#openemu): upstream explicitly lists WonderSwan. |
| ColecoVision | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance), [Folium](#folium)<br>**macOS:** [OpenEmu](#openemu) |
| Intellivision | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| Vectrex | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| PC Engine / TurboGrafx | **iOS / iPadOS:** [RetroArch](#retroarch) and [Provenance](#provenance) (including documented CD / SuperGrafx cores) |
| PC-FX | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**macOS:** [OpenEmu](#openemu) |
| NEC PC-98 | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance) |
| MSX | **iOS / iPadOS:** [RetroArch](#retroarch) |
| Amiga | **iOS / iPadOS:** [RetroArch](#retroarch) |
| Commodore 64 and 8-bit relatives | **iOS / iPadOS:** [RetroArch](#retroarch) |
| ZX Spectrum | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance) |
| Sharp X68000 | **iOS / iPadOS:** [RetroArch](#retroarch) |
| Panasonic 3DO | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance) |
| Philips CD-i | **iOS / iPadOS:** [Provenance](#provenance) |
| Magnavox Odyssey² | **iOS / iPadOS:** [Provenance](#provenance) |
| BBC Micro | **iOS / iPadOS:** [RetroArch](#retroarch) |
| Amstrad CPC / GX4000 | **iOS / iPadOS:** [RetroArch](#retroarch) |
| Enterprise 128 | **iOS / iPadOS:** [Provenance](#provenance) |
| Watara Supervision | **iOS / iPadOS:** [RetroArch](#retroarch), [Provenance](#provenance) |
| Fairchild Channel F | **iOS / iPadOS:** [RetroArch](#retroarch) |
| Palm OS | **iOS / iPadOS:** [RetroArch](#retroarch) |
| Classic adventure-game engines | **iOS / iPadOS:** [scummvm](#scummvm); [RetroArch](#retroarch) (ScummVM core; supported games only) |
| Famicom Disk System | **macOS:** [OpenEmu](#openemu) |
| SG-1000 | **macOS:** [OpenEmu](#openemu) |
| Odyssey² / Videopac+ | **macOS:** [OpenEmu](#openemu) |
| Xbox | **iOS / iPadOS:** [projectreach](#halopad)<br>**macOS (Apple silicon):** [projectreach](#halopad) |
| iOS | **Android:** [iDroid](#idroid) (ARM64 only) |
| iPadOS | **Android:** [iDroid](#idroid) (ARM64 only)<br>**Switch OLED:** [ios-on-switch-lmao](#ipados-on-switch-oled) (OLED model only) |

## By host

[Full reverse index, generated from every documented route](MATRIX.md#by-destination). The following highlights use broader device families where explicitly documented.

Start from the machine you have. Each guest is followed by the projects that provide that route; the [technology routes](#technology-routes) below contain the full entries.

| Host | Guests and projects |
| --- | --- |
| Windows | **Windows:** native, [redalert2-recomp](#red-alert-2-recomp), [nfsu2-recompiled](#need-for-speed-underground-2-recompiled)<br>**Linux:** [WSL](#wsl), [VirtualBox](#virtualbox)<br>**DOS:** [dosbox-x](#dosbox-x)<br>**Classic consoles:** [RetroArch](#retroarch), [dolphin](#dolphin), [duckstation](#duckstation), [pcsx2](#pcsx2), [rpcs3](#rpcs3), [shadPS4](#shadps4), [mgba](#mgba), [melonDS](#melonds), [azahar](#azahar), [ppsspp](#ppsspp), [Vita3K](#vita3k), [flycast](#flycast), [Cemu](#cemu)<br>**Switch:** [Ryujinx](#ryujinx), [Eden](#eden), *[SavageWindRecomp](#savagewindrecomp) (BOTW)*, [totk-pc-recomp](#totk-pc-recomp), [super-odyssey-pc-recomp](#super-odyssey-pc-recomp), [xc3-recomp](#xenoblade-chronicles-3-recomp), [PLARecomp](#pokémon-legends-arceus-recomp)<br>**Switch 2:** *[Hookshot](#hookshot) (Ocarina of Time)*, [OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**PS5:** [KytyPS5](#kytyps5), [sharpemu](#sharpemu)<br>**Xbox / 360:** [xemu](#xemu), [xenia](#xenia), [XenonRecomp](#xenonrecomp), [UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly:** [wasmtime](#wasmtime)<br>**PS4:** [GR2port](#gravity-rush-2-native-port), [driveclub-recomp](#driveclub-native-port) |
| Windows on Arm | **Windows x86/x64:** [Windows on Arm emulation](#windows-on-arm-x86x64-emulation)<br>**Linux:** [WSL](#wsl)<br>**Arm guests:** [VirtualBox](#virtualbox) |
| Linux | **Windows:** [wine](#wine), [Proton](#proton), [FEX](#fex), [box64](#box64), [hangover](#hangover), [redalert2-recomp](#red-alert-2-recomp)<br>**Linux:** native<br>**Android:** [waydroid](#waydroid), [redroid-doc](#redroid)<br>**DOS:** [dosbox-x](#dosbox-x)<br>**Classic consoles:** [RetroArch](#retroarch), [dolphin](#dolphin), [duckstation](#duckstation), [pcsx2](#pcsx2), [rpcs3](#rpcs3), [shadPS4](#shadps4), [mgba](#mgba), [melonDS](#melonds), [azahar](#azahar), [ppsspp](#ppsspp), [Vita3K](#vita3k), [flycast](#flycast), [Cemu](#cemu)<br>**Switch:** [Ryujinx](#ryujinx), [Eden](#eden), *[SavageWindRecomp](#savagewindrecomp) (BOTW)*, [totk-pc-recomp](#totk-pc-recomp), [super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**Switch 2:** *[Hookshot](#hookshot) (Ocarina of Time)*, [OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**PS5:** [KytyPS5](#kytyps5), [sharpemu](#sharpemu)<br>**Xbox / 360:** [xemu](#xemu), [xenia](#xenia), [XenonRecomp](#xenonrecomp), [UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly:** [wasmtime](#wasmtime)<br>**PS4:** [GR2port](#gravity-rush-2-native-port), [driveclub-recomp](#driveclub-native-port) |
| Linux on Arm64 | **Windows:** [FEX](#fex), [box64](#box64), [box86](#box86), [hangover](#hangover)<br>**Linux:** native<br>**Android:** [waydroid](#waydroid), [redroid-doc](#redroid)<br>**DOS:** [dosbox-x](#dosbox-x)<br>**Classic consoles:** [RetroArch](#retroarch), [dolphin](#dolphin), [duckstation](#duckstation), [pcsx2](#pcsx2), [rpcs3](#rpcs3), [shadPS4](#shadps4), [mgba](#mgba), [melonDS](#melonds), [ppsspp](#ppsspp)<br>**Switch:** [Ryujinx](#ryujinx), [Eden](#eden)<br>**PS4:** [GR2port](#gravity-rush-2-native-port)<br>**macOS:** [xnulinux](#xnulinux) (ARM64 host; macOS userspace only) |
| SteamOS | **Linux:** native<br>**Windows:** [Proton](#proton), [wine](#wine)<br>**Android:** *[waydroid](#waydroid) via Distrobox*<br>**DOS:** [dosbox-x](#dosbox-x)<br>**Classic consoles:** [RetroArch](#retroarch), [dolphin](#dolphin), [duckstation](#duckstation), [pcsx2](#pcsx2), [rpcs3](#rpcs3), [shadPS4](#shadps4), [mgba](#mgba), [melonDS](#melonds), [azahar](#azahar), [ppsspp](#ppsspp), [Vita3K](#vita3k), [flycast](#flycast), [Cemu](#cemu)<br>**Switch:** [Ryujinx](#ryujinx), [Eden](#eden), [super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**Switch 2:** *[Hookshot](#hookshot) (Ocarina of Time)*, [OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**PS5:** [KytyPS5](#kytyps5), [sharpemu](#sharpemu)<br>**Xbox / 360:** [xemu](#xemu), [xenia](#xenia), [XenonRecomp](#xenonrecomp), [UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly:** [wasmtime](#wasmtime) |
| macOS | **Windows:** [CrossOver](#crossover), [Game Porting Toolkit](#game-porting-toolkit), [wine](#wine), [Parallels Desktop](#parallels-desktop), [VMware Fusion](#vmware-fusion), [UTM](#utm), [steamac](#steamac) (Proton + FEX), [redalert2-recomp](#red-alert-2-recomp)<br>**macOS:** native; Intel apps via [Rosetta 2](#rosetta-2)<br>**Linux:** [UTM](#utm), [lima](#lima), [VirtualBox](#virtualbox), [qemu](#qemu), [steamac](#steamac) (x86 games via FEX)<br>**SteamOS:** [steamac](#steamac) (ARM64)<br>**iOS apps:** [touchHLE](#touchhle) (early apps), [PlayCover](#playcover) (Apple silicon)<br>**iOS system:** *[vphone-aio](#vphone-aio)* (Apple silicon)<br>**Android:** [Mac.apk](#macapk), [UTM](#utm)<br>**DOS:** [dosbox-x](#dosbox-x)<br>**Classic consoles:** [RetroArch](#retroarch), [dolphin](#dolphin), [duckstation](#duckstation), [pcsx2](#pcsx2), [rpcs3](#rpcs3), [shadPS4](#shadps4), [mgba](#mgba), [melonDS](#melonds), [azahar](#azahar), [ppsspp](#ppsspp), [Vita3K](#vita3k), [flycast](#flycast), [Cemu](#cemu)<br>**Switch:** [Ryujinx](#ryujinx), [Eden](#eden), [nxnative](#nxnative), [NX2Apple](#nx2apple), [MacNativeGames](#macnativegames), *[S2Arm](#s2arm)*, [super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**PS5:** [KytyPS5](#kytyps5), [sharpemu](#sharpemu)<br>**Xbox / 360:** [xemu](#xemu), [xenia](#xenia), [XenonRecomp](#xenonrecomp), [UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly:** [wasmtime](#wasmtime)<br>**Switch 2:** [nxnative](#nxnative), [NX2Apple](#nx2apple), *[MacNativeGames](#macnativegames) (selected experimental titles)*<br>**PS4:** [bloodborne-mac](#bloodborne-native-for-mac), [PS4Recomp](#ps4recomp), [ps4-native-mac](#ps4-native), [GR2port](#gravity-rush-2-native-port), [driveclub-recomp](#driveclub-native-port) |
| iOS / iPadOS | **Windows x86/x64:** [Madeira](#madeira), [iDeck](#ideck), [BCD Games](#bcd-games), [playport](#playport), [Porthole](#porthole), *[WineGlass](#wineglass) (limited scope)*, *[recomp-kit](#recomp-kit) (limited scope)*, *[populous-recomp](#populous-recomp) (limited scope)*, [projectreach](#halopad)<br>**Linux x86/x64:** [ish](#ish), [UTM](#utm)<br>**Linux arm64:** [UTM](#utm), *[LinPad](#linpad-os) (iPadOS-only pre-release)*<br>**macOS:** *[Henge](#henge) (full macOS guest)*, *[CyPort](#cyport) (limited scope)*, [agepad](#agepad)<br>**PC:** [sts2-ios](#slay-the-spire-2-ios)<br>**Android:** [Husk](#husk)<br>**DOS / Windows 3.x–9x:** *[UTM SE](#utm) (DOS system emulation)*; [RetroArch](#retroarch), [Provenance](#provenance) (DOS only)<br>**GB / GBC / GBA:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**Nintendo DS:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**Nintendo 3DS:** [Folium](#folium); [Provenance](#provenance) (documented 3DS core, build and device restrictions apply)<br>**Nintendo 64:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [goldenpad](#goldenpad)<br>**GameCube / Wii:** *[dolphin-ios](#dolphinios) (JIT-dependent beta)*<br>**Switch 1:** [nxnative](#nxnative), [NX2Apple](#nx2apple), [Touchable](#touchable), [MacNativeGames](#macnativegames), *[S2Arm](#s2arm)*<br>**Switch 2:** *[S2Arm](#s2arm) (Ocarina of Time and Donkey Kong Bananza)*, *[NX2Apple](#nx2apple) (selected titles)*<br>**PS1 / PS2:** [RetroArch](#retroarch), [Provenance](#provenance), [Folium](#folium) (PS1 only); *[Play-](#play) (PS2, JIT, outside the App Store)*<br>**PS3:** *[Bakugan Recomp](#bakugan-battle-brawlers-ios-recomp)*<br>**PS4:** *[Husk](#husk)*, [god-of-war-3-ios](#olympus-god-of-war-iii)<br>**Sega Dreamcast:** [Provenance](#provenance); *[iFly](#ifly) (Flycast-based iOS beta)*<br>**Xbox 360:** *[NativeiOSPorts](#native-ios-ports) (selected titles)*<br>**NES / Famicom:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**SNES / Super Famicom:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**Virtual Boy:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Pokémon mini:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Sega Master System / Game Gear:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Sega Genesis / Mega Drive:** [RetroArch](#retroarch), [Delta](#delta), [Provenance](#provenance), [Folium](#folium)<br>**Sega CD / 32X:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Sega Saturn:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Sega SG-1000:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**PlayStation Portable:** [ppsspp](#ppsspp), [RetroArch](#retroarch), [Provenance](#provenance)<br>**Arcade:** [MAME4iOS](#mame4ios) (MAME); [RetroArch](#retroarch) (available arcade cores)<br>**Sega NAOMI / Atomiswave:** *[iFly](#ifly) (beta)*<br>**Atari 2600 / 5200 / 7800:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Atari Jaguar:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Atari Lynx:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Atari 8-bit computers:** [Provenance](#provenance)<br>**Neo Geo / Neo Geo CD:** [RetroArch](#retroarch); [Provenance](#provenance) (Neo Geo only)<br>**Neo Geo Pocket / Color:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**WonderSwan / Color:** [RetroArch](#retroarch), [Provenance](#provenance), [Folium](#folium)<br>**ColecoVision:** [RetroArch](#retroarch), [Provenance](#provenance), [Folium](#folium)<br>**Intellivision:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Vectrex:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**PC Engine / TurboGrafx:** [RetroArch](#retroarch) and [Provenance](#provenance) (including documented CD / SuperGrafx cores)<br>**PC-FX:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**NEC PC-98:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**MSX:** [RetroArch](#retroarch)<br>**Amiga:** [RetroArch](#retroarch)<br>**Commodore 64 and 8-bit relatives:** [RetroArch](#retroarch)<br>**ZX Spectrum:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Sharp X68000:** [RetroArch](#retroarch)<br>**Panasonic 3DO:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Philips CD-i:** [Provenance](#provenance)<br>**Magnavox Odyssey²:** [Provenance](#provenance)<br>**BBC Micro:** [RetroArch](#retroarch)<br>**Amstrad CPC / GX4000:** [RetroArch](#retroarch)<br>**Enterprise 128:** [Provenance](#provenance)<br>**Watara Supervision:** [RetroArch](#retroarch), [Provenance](#provenance)<br>**Fairchild Channel F:** [RetroArch](#retroarch)<br>**Palm OS:** [RetroArch](#retroarch)<br>**Classic adventure-game engines:** [scummvm](#scummvm); [RetroArch](#retroarch) (ScummVM core; supported games only)<br>**Xbox:** [projectreach](#halopad) |
| FreeBSD | **PS3:** [rpcs3](#rpcs3) |
| Android | **Windows:** [winlator](#winlator), [Boxedwine](#boxedwine), [DroidDeck](#droiddeck), [nfsu2-recompiled](#need-for-speed-underground-2-recompiled), [BatmanArkhamCityRecomp](#batman-arkham-city-recomp)<br>**Linux:** [DroidDeck](#droiddeck)<br>**Android:** native<br>**Classic consoles:** [mgba](#mgba), [melonDS](#melonds), [dolphin](#dolphin), [ppsspp](#ppsspp), [azahar](#azahar), [Vita3K](#vita3k), [flycast](#flycast)<br>**PS1 / PS2:** [RetroArch](#retroarch), [NetherSX2-classic](#nethersx2-classic)<br>**Switch:** [Eden](#eden), [BOTWRecompAndroid](#botwrecompandroid), [TOTKDroid](#totkdroid), [LASRecompAndroid](#lasrecompandroid)<br>**PS4:** [GR2port](#gravity-rush-2-native-port)<br>**iOS:** [iDroid](#idroid) (ARM64 only)<br>**iPadOS:** [iDroid](#idroid) (ARM64 only) |
| OPPO Pad Mini (OPD2515) | **macOS 27.3:** *[OPPO-Pad-Mini-macOS-Release](#oppo-pad-mini-macos) (bare-metal dual boot)* |
| Redmi K40 / POCO F3 (alioth) | **SteamOS:** *[SteamOSforAlioth](#steamosforalioth)* (replaces Android)<br>**Windows:** [Proton](#proton), [FEX](#fex)<br>**Linux:** native |
| Browser | **DOS:** [v86](#v86), [JSLinux](#jslinux)<br>**Older Windows:** [v86](#v86), [JSLinux](#jslinux)<br>**Linux:** [v86](#v86), [JSLinux](#jslinux), [cheerpx-meta](#cheerpx)<br>**Android:** *[wasmdroid](#wasmdroid)*<br>**WebAssembly:** native |
| Switch 1 (homebrew) | **GBA / GBC / GB:** [mgba](#mgba), [RetroArch](#retroarch)<br>**DS / N64 / PS1 / PSP:** [RetroArch](#retroarch) (core-dependent)<br>**Dreamcast:** [flycast](#flycast)<br>**Linux:** [Lakka](#lakka)<br>**Windows via Linux:** [box64](#box64), [wine](#wine)<br>**PS4:** [OlympusPort](#olympusport) |
| PS5 (jailbroken) | **GBA / GBC / GB / PS2:** [PS5_RetroArch](#ps5-retroarch)<br>**Switch:** [ProsperoEden](#prosperoeden)<br>**Android (arm64 games):** *[Hydroid](#hydroid)*<br>**Linux:** [ps5-linux-loader](#ps5-linux)<br>**Windows via Linux:** [ps5-linux-loader](#ps5-linux), [Proton](#proton) |
| PS Vita (homebrew) | **macOS (ARM64, one title):** *[mina-recomp](#mina-recomp)* |
| Apple Silicon Macs | **Linux arm64:** [Aurora Silicon](#aurora-silicon) (native boot; beta) |
| Switch OLED | **iPadOS:** [ios-on-switch-lmao](#ipados-on-switch-oled) (OLED model only) |

## Technology routes

The projects are grouped by the mechanism that makes the route work. Pick the narrowest category that matches your problem; many routes combine two or more.

### Compatibility layers

#### WSL

**Route:** Linux x86/x64 and arm64 → Windows 10/11 · **Status:** Mature · **Type:** Lightweight virtual machine with OS integration

Windows Subsystem for Linux runs a real Linux kernel in a lightweight VM and integrates filesystem, networking, and process launching with Windows. WSLg adds GUI application support. It is the default way to run Linux tooling on Windows, but it is not a full desktop replacement and does not make arbitrary Linux kernel modules or hardware passthrough work.

[Source](https://github.com/microsoft/WSL) · [Documentation](https://learn.microsoft.com/windows/wsl/)

#### DroidDeck

**Route:** Windows x86/x64 games and Linux applications → Android on Arm64 · **Status:** Active · **Type:** ARM64 Proton and FEX in a Linux runtime

DroidDeck runs Valve's Steam client in Big Picture locally on Android, using ARM64 Proton for Windows games and FEX for x86 code. Its Linux runtime also supports desktop applications. It requires Android 9 or later and supported Adreno hardware (730 or newer, or 8xx); Adreno 6xx is experimental, while Mali, Xclipse, PowerVR, and Adreno 710 are unsupported. No root is needed, but compatibility and performance vary by device, and Android child-process restrictions must be disabled.

[Source](https://github.com/Droid-Deck/DroidDeck)

#### iDroid

**Route:** iOS / iPadOS 27.2.1 → ARM64 Android · **Status:** Active · **Type:** ARM64 kernel compatibility layer

Runs iOS and iPadOS 27.2.1 inside an Android app using native ARM64 code execution and a kernel compatibility layer. The project describes iOS as the most mature system; app compatibility varies. The published interface refresh rate is not a game benchmark.

[Official site](https://idroid.run/) · [Project source](https://github.com/tiann/iDroid)

#### darling

**Route:** macOS applications → Linux · **Status:** Experimental · **Type:** Darwin/macOS compatibility layer

Darling implements macOS's Mach IPC, POSIX, and Darwin syscall interfaces on top of Linux, together with reimplementations of Apple frameworks. It uses DPREFIXes in the spirit of Wine prefixes. Command-line tools are the most usable target; GUI support, AppKit, and the Metal-on-Vulkan backend are still in development. It does not support `.mpkg` installers yet, and prefixes require overlayfs.

[Source](https://github.com/darlinghq/darling)

#### waydroid

**Route:** Android applications → Linux (Arm and x86) · **Status:** Active · **Type:** Container-based Android runtime

Waydroid boots a full Android system image in a Linux container using namespaces, sharing the host kernel. It is the common route for Android apps on Linux phones and desktops. It needs a compatible kernel with binder support, does not ship Google Play services, and running Arm apps on x86 usually requires a native bridge such as libhoudini or libndk.

[Source](https://github.com/waydroid/waydroid)

#### xnulinux

**Route:** macOS userspace → ARM64 Linux · **Status:** Active · **Type:** Hosted XNU kernel

Runs macOS userspace alongside ARM64 Linux through a hosted XNU kernel module. The author shows a macOS desktop and apps on a bare-metal NVIDIA DGX Spark and separately inside an ARM64 Linux VM on Apple Silicon. No game compatibility or FPS data is published.

[Project source](https://github.com/AFK-surf/xnulinux)

#### Mac.apk

**Route:** Android apps → macOS 26.4+ on Apple silicon · **Status:** Active · **Type:** Android application environment

Mac.apk implements the Android application environment directly on macOS instead of booting Android in an emulator or virtual machine. Apps launch as ordinary Mac processes, use the Mac GPU, and run arm64 code natively; a recompiler handles older 32-bit ARM native libraries. It requires macOS 26.4 or later and Apple silicon, and its compatibility list reports 58 fully playable apps out of 71 tested (October 2026). It is alpha software, and apps run with your macOS user permissions rather than a phone-style sandbox.

[Source](https://github.com/kksimp/Mac.apk) · [Compatibility](https://github.com/kksimp/Mac.apk/blob/main/COMPATIBILITY.md)

#### wine

**Route:** Windows x86/x64 and Windows 3.x/9x software → Linux, macOS, and other Unix-like systems · **Status:** Mature · **Type:** API compatibility layer

Wine reimplements the Windows NT user and kernel interfaces as Unix libraries, so Windows PE binaries can run without a Windows installation. It is the foundation of Proton, CrossOver, Hangover, and Winlator. On Arm hosts, pair Wine with FEX, Box64, or Rosetta 2; Wine itself does not translate x86 instructions. Anti-cheat, kernel drivers, some DRM, and tightly integrated Windows components remain common failures.

[Website](https://www.winehq.org/) · [Source](https://github.com/wine-mirror/wine)

#### winlator

**Route:** Windows x86/x64 applications → Android on Arm · **Status:** Active · **Type:** Android app bundling Wine and Box86/Box64

Winlator packages Wine, Box86/Box64, and graphics drivers into an Android app for running Windows games and utilities. It works best on Snapdragon/Adreno devices and with older or simpler titles. Expect thermal limits, driver-specific bugs, no kernel anti-cheat support, and a non-trivial setup process.

[Source](https://github.com/brunodev85/winlator)

#### hangover

**Route:** Windows x86/x64 applications → Arm64 Linux · **Status:** Active · **Type:** Wine WoW64 with ARM64EC and FEX

Hangover runs x86 and x86-64 Windows applications on Arm64 Wine using ARM64EC and emulator DLLs. Only the application code is emulated; Windows and Unix calls execute natively outside the emulator. It also runs native Arm64 Windows binaries. It is Arm64 Linux only, DXVK needs a Vulkan 1.3 driver, and the project is explicitly experimental.

[Source](https://github.com/AndreRH/hangover)

#### apksim

**Route:** Android APKs → Apple silicon macOS (interactive apps); Linux x86_64 / arm64 (headless Docker UI tests) · **Status:** Active · **Type:** Android compatibility layer and test runner

apksim runs compatible APKs as a single process, with interactive windows on Apple silicon Macs. Its Linux Docker path runs headless Android UI tests on x86_64 and arm64 without KVM. The runtime has no Google Play Services; Flutter is not currently supported, and native libraries must match the host ABI. The upstream compatibility dashboard tracks launches of selected public APKs on Linux arm64 only.

[Source](https://github.com/aglose/apksim) · [Linux and Docker](https://apksim.dev/latest/linux-and-docker/) · [Linux arm64 launch results](https://apksim.dev/compatibility/)

#### Boxedwine

**Route:** 16/32-bit Windows applications → Windows, macOS, Linux, and the web · **Status:** Active · **Type:** CPU emulation plus Wine

Boxedwine emulates a 32-bit Linux kernel and CPU, then runs a 32-bit Wine build inside that environment. It supports OpenGL, Direct3D, and Vulkan through host libraries, and has an Emscripten/Web build. It is useful for old 32-bit Windows software on modern 64-bit systems, but it is 32-bit only and carries emulation overhead; the web build has no JIT and is slow.

[Source](https://github.com/danoon2/Boxedwine)

#### Husk

**Route:** Android apps and games (arm64) → iPhone/iPad; experimental PS4 games → iPhone/iPad · **Status:** Active · **Type:** Android compatibility layer and emulator

Husk runs Android APKs on iOS. Its translation layer executes the game's 64-bit Android code directly on the iPhone CPU and supplies Android's C library, Java calls, OpenGL ES through ANGLE, Vulkan through MoltenVK, audio, touch, and controllers; a QEMU/LineageOS emulation mode handles apps the translation layer cannot run. It requires iOS 16 or later, sideloading through SideStore, AltStore, or TrollStore, JIT through StikJIT, StikDebug, or a jailbreak, and arm64-v8a APKs. Java-only apps need the slower emulation path, and Play services appear installed but signed out. Husk 3.0 also adds an experimental PS4 layer for PKG and folder-based games.

[Source](https://github.com/Leviidev/Husk)

#### Proton

**Route:** Windows games → Linux (Steam Deck and desktop Steam) · **Status:** Mature · **Type:** Wine distribution with graphics translation

Proton bundles Wine with DXVK, VKD3D-Proton, FAudio, and game-specific patches, and integrates with Steam Play. It is the default route for most Windows games on Linux. It is not a general-purpose Windows desktop, and games with kernel anti-cheat or unsupported launchers may still fail. Valve's own README notes that Arm64 Proton builds are intended for Arm Steam, not x86 Steam running through FEX.

[Source](https://github.com/ValveSoftware/Proton)

<a name="linpad-os"></a>

#### LinPad

**Route:** Linux (Alpine) desktop applications → iPad with M1 or newer · **Status:** Active · **Type:** Local Linux environment

LinPad OS is a pre-release Linux desktop environment for iPad built on Alpine Linux. It runs locally as an iPad app, with a tiling desktop, terminal, and Alpine packages, and can run desktop programs such as VS Code, Firefox, Python, Node.js, and Git. It targets iPads with M1 or newer on iPadOS 17 or later, requires sideloading with your own Apple ID, and uses StikDebug for ARM64 JIT in fast mode. It does not support Docker, Steam, or x86 games, and it does not replace iPadOS.

[Website](https://linpados.com/) · [Source](https://github.com/fspecii/LinPad)

#### Madeira

**Route:** Windows PC games → local iPhone / iPad · **Status:** Active · **Type:** Compatibility runtime

Runs compatible Windows PC games on iPhone and iPad with Wine, FEX and Metal. Madeira Dock runs Valve’s Windows Steam client for games that need it. The game runs on the device rather than streaming from another computer.

[Source](https://github.com/willfaust/Madeira)

#### PlayCover

**Route:** iOS apps and games → macOS 12+ on Apple silicon · **Status:** Active · **Type:** Native application compatibility wrapper

PlayCover wraps iOS apps in an environment that imitates an iPad, letting them run natively on Apple silicon with mouse, keyboard, controller support, and custom touch-to-key mappings. It imports decrypted IPA files obtained legally; it does not decrypt apps or boot a complete iOS virtual machine. Intel Macs are unsupported, and app compatibility, login flows, and game controls vary by title.

[Source](https://github.com/PlayCover/PlayCover) · [Documentation](https://docs.playcover.io/)

#### playport

**Route:** Windows PC games → local iPhone · **Status:** Active · **Type:** Windows game launcher and runtime

Runs selected Windows games locally on iPhone with a Madeira-derived runtime. The publisher documents multiple storefront libraries and a Portal 2 playtest; sign-in and downloads are not evidence of interactive Valve Steam Big Picture.

[Source](https://github.com/playportdev/playport) · [Release notes](https://playport.dev/releases/)

#### iDeck

**Route:** Windows PC games → local iPhone · **Status:** Active · **Type:** Steam Big Picture launcher using Madeira

Uses the real Valve Steam client in Big Picture with local Windows gameplay provided by Madeira. The project reports interactive Steam login and local gameplay on a test iPhone. The iPad is a target, but iPad gameplay testing remains open.

[Source](https://github.com/kuscholar/iDeck)

#### touchHLE

**Route:** Early iOS apps (iPhone OS 2.x–4.0) → Windows, macOS, Android, and Linux builds · **Status:** Active · **Type:** High-level emulator

touchHLE does not emulate iPhone hardware. It takes the place of iOS and provides its own Foundation, UIKit, OpenGL ES, and OpenAL implementations, while Dynarmic executes the 32-bit app code. It targets early games rather than modern apps. Compatibility is tracked in a community database, but most apps from the era still do not work, and 64-bit iOS is explicitly out of scope.

[Source](https://github.com/touchHLE/touchHLE) · [Compatibility database](https://appdb.touchhle.org/)

#### Porthole

**Route:** Windows PC games → local iPhone / iPad · **Status:** Active · **Type:** Multi-store Madeira launcher

An iPhone/iPad launcher using the Madeira runtime. The author reports around 57 FPS in Factorio on an M4 iPad Pro. The public app documents JIT; a separate AOT experiment is not a generally available JIT-free path.

[Source](https://github.com/tylerkaska112/Porthole)

#### Hydroid

**Route:** Android games (arm64) → PS5 (jailbroken) · **Status:** Active · **Type:** Android API compatibility with ARM-to-x86-64 JIT

Hydroid uses Dynarmic to translate a game's arm64 code to x86-64 and implements the Android C/Java interfaces and graphics, audio, and input services it needs. Supported titles run as individual PS5 homebrew apps without an Android system image. Only APKs with `lib/arm64-v8a` work; compatibility depends on per-game engine/API support and tested game versions. It requires a PS5 that can run homebrew, and users must provide their own game files.

[Source](https://github.com/ZiZc3/Hydroid)

<a name="redroid"></a>

#### redroid-doc

**Route:** Android → Linux hosts using Docker, Podman, or Kubernetes · **Status:** Active · **Type:** Multi-arch Android container

redroid runs Android in a container on arm64 and amd64 Linux hosts, with GPU support and an optional native bridge for Arm apps on x86. It is aimed at cloud Android and remote-device workloads. It is not a desktop Android emulator, Google Mobile Services are not bundled, and the host kernel must provide the required Android features.

[Source](https://github.com/remote-android/redroid-doc)

#### libhybris

**Route:** Android hardware libraries → glibc-based Linux distributions · **Status:** Active · **Type:** Low-level compatibility glue

libhybris lets glibc systems load and use bionic-based Android hardware adaptation layers and drivers. It underpins Sailfish OS, Halium, and Ubuntu Touch on Android-derived kernels. It is infrastructure rather than a user-facing emulator: it is distro-specific, low-level, and only useful when the host kernel and hardware match.

[Source](https://github.com/libhybris/libhybris)

#### Whisky

**Route:** Windows games → Apple silicon Macs · **Status:** See upstream · **Type:** Wine wrapper

Runs Windows games in local Wine bottles on macOS 14 or later. Upstream has stopped active maintenance.

[Source](https://github.com/Whisky-App/Whisky)

#### WineGlass

**Route:** Windows x86/x64 → iPhone · **Status:** Experimental · **Type:** JIT translation and Win32 compatibility

Experimental x86/x64 Windows program support on iPhone using blink JIT and a Win32 compatibility layer. It is not evidence of broad game support.

[Source](https://github.com/Contonion/WineGlass)

#### CrossOver

**Route:** Windows applications and games → macOS (Intel and Apple silicon) and Linux · **Status:** Proprietary · **Type:** Commercial Wine distribution

CrossOver is CodeWeavers' supported Wine build with installers, a polished UI, and per-application fixes. On Apple silicon it runs x86 Windows binaries through Rosetta 2 and can use Apple's D3DMetal or Vulkan-based graphics paths. It is the least fiddly way to run many Windows productivity apps on a Mac, but it is paid software and does not solve anti-cheat or driver-level dependencies.

[Website](https://www.codeweavers.com/crossover)

#### GOW3rehooked

**Route:** PS4 → Windows · Linux (separate builds) · **Status:** Beta · **Type:** Title-specific PS4 compatibility runtime

Runs the PS4 release of God of War III Remastered using its own PS4 HLE runtime and Vulkan, independent of shadPS4. The hosts are separate builds: **Windows** 10/11 x86-64 (standard x86-64-v3/AVX2, experimental AVX1); **Linux** x86-64 AppImage (Mesa RADV 26.2+ on AMD GPUs). Requires your own copy: CUSA01623 (US) or CUSA01715 (EU), v1.02; no game code or assets are included.

[Source](https://github.com/cuesta4/GOW3rehooked)

#### BCD Games

**Route:** Windows PC games → local iPhone / iPad · **Status:** Experimental · **Type:** Madeira-based compatibility app

A local Windows game runtime for iOS and iPadOS. The project documents Steam library downloads and BCD Dock launching titles through Valve’s own Windows Steam client. Compatibility depends on the title and device.

[Source](https://github.com/thebcd69/bcd-games)

### Binary translation and userspace emulation

#### FEX

**Route:** x86 and x86-64 Linux binaries → Arm64 Linux · **Status:** Mature · **Type:** Userspace emulator with JIT

FEX runs 32-bit and 64-bit x86 Linux programs on Arm64 Linux and is commonly paired with Wine or Proton for Windows games. It forwards graphics and other API calls to host libraries to reduce overhead. It needs an x86-64 root filesystem and ARMv8.0-A or newer with FEAT_FP and FEAT_CRC32. Performance and compatibility depend heavily on the application and on how well its libraries are thunked.

[Source](https://github.com/FEX-Emu/FEX)

#### box64

**Route:** x86-64 Linux binaries → Arm64, RISC-V 64, and LoongArch Linux · **Status:** Mature · **Type:** Userspace emulator with dynamic recompiler

Box64 translates x86-64 Linux programs on non-x86 64-bit little-endian hosts and wraps native libraries such as libc, SDL, OpenGL, and Vulkan. Its DynaRec is typically 5–10 times faster than interpretation. It supports Wine64 and Proton; 32-bit Windows components need Box86 or Box32. Unity games and OpenGL 3+ titles can still be difficult on low-end Arm or RISC-V boards.

[Source](https://github.com/ptitSeb/box64) · [Compatibility list](https://box86.org/app/)

#### blink

**Route:** x86-64 Linux binaries → Linux, macOS, and other POSIX hosts · **Status:** Active · **Type:** Minimal userspace emulator

blink is a very small x86-64-linux userspace emulator with a JIT and an interpreter, designed as a simpler alternative to `qemu-x86_64`. It runs Linux binaries, including full chroots, and supports debugging and tracing. It implements the Linux ABI rather than full-system hardware, and some Linux APIs (for example System V message queues) are unsupported.

[Source](https://github.com/jart/blink)

#### ish

**Route:** x86 Linux userland → iOS and iPadOS · **Status:** Active · **Type:** Userspace x86 emulation with syscall translation

iSH runs an Alpine Linux shell on iOS by emulating x86 and translating Linux system calls. Its interpreter uses threaded code rather than JIT, which is why it can ship on the App Store. It is useful for shell tools and small Linux utilities, but it is 32-bit x86 only, cannot use GPU acceleration, and is slow for heavy workloads.

[Source](https://github.com/ish-app/ish) · [App Store](https://apps.apple.com/app/ish-shell/id1436902243)

#### box86

**Route:** x86 Linux binaries → 32-bit Arm Linux (and 64-bit hosts with a 32-bit userland) · **Status:** Active · **Type:** Userspace emulator with dynamic recompiler

Box86 is the 32-bit sibling of Box64. It needs a 32-bit subsystem and toolchain, so it is often used on multiarch Arm systems and alongside Box64 for 32-bit Windows components. It can wrap native libraries for speed. On Switchroot Linux, the lack of Armhf NVIDIA GPU drivers makes accelerated 32-bit games difficult.

[Source](https://github.com/ptitSeb/box86)

#### Rosetta 2

**Route:** x86-64 macOS applications → Apple silicon macOS · **Status:** Mature, sunset announced · **Type:** Apple binary translator

Rosetta 2 translates x86-64 macOS applications for Apple silicon, using ahead-of-time translation and a JIT path. It does not translate kernel extensions or virtual-machine apps that virtualize x86-64 platforms, and it does not support AVX-512. Apple now says full Rosetta support ends with macOS 27; from macOS 28 it will retain only a subset for older unmaintained games. Plan around that deadline.

[Documentation](https://developer.apple.com/documentation/apple-silicon/about-the-rosetta-translation-environment) · [2026 support notice](https://developer.apple.com/news/?id=w5ngl9k2) · [Support article](https://support.apple.com/en-us/102527)

#### Windows on Arm x86/x64 emulation

**Route:** x86 and x64 Windows applications → Windows 11 on Arm · **Status:** Mature · **Type:** Built-in OS emulation

Windows 11 on Arm emulates x86 and x64 user-mode applications transparently; the improved emulator shipped in recent releases is commonly called Prism. It requires no extra component and is the default route for legacy Windows apps on Snapdragon and other Arm PCs. Kernel drivers, anti-cheat, some instruction-set extensions, and performance-sensitive workloads remain problematic.

[Documentation](https://learn.microsoft.com/windows/arm/apps-on-arm-x86-emulation)

### Graphics API translation

#### dxvk

**Route:** Direct3D 8/9/10/11 → Vulkan · **Status:** Mature · **Type:** Graphics API translation layer

DXVK translates Direct3D 8, 9, 10, and 11 to Vulkan and is a core part of Proton. It supports state caching, graphics pipeline libraries, and a HUD, and it also works on Windows. It requires a reasonably modern Vulkan driver; Direct3D 12 needs VKD3D-Proton. Driver bugs and anti-cheat are the usual blockers.

[Source](https://github.com/doitsujin/dxvk) · [Driver support wiki](https://github.com/doitsujin/dxvk/wiki/Driver-support)

#### angle

**Route:** OpenGL ES 2.0/3.0/3.1 → Vulkan, Direct3D 9/11, desktop OpenGL, OpenGL ES, Metal, or WebGPU · **Status:** Mature · **Type:** Graphics API translation layer

ANGLE translates OpenGL ES calls to a host graphics API. It is the default WebGL backend in Chrome and Firefox on Windows and is used across browsers, emulators, and applications. It implements OpenGL ES, not the full desktop OpenGL API, and feature support varies by backend.

[Source](https://github.com/google/angle)

#### vkd3d-proton

**Route:** Direct3D 12 → Vulkan · **Status:** Mature · **Type:** Graphics API translation layer

VKD3D-Proton implements the full Direct3D 12 API on Vulkan and is Proton's D3D12 backend. It aggressively uses modern Vulkan features for performance and game compatibility. It requires Vulkan 1.3 and strong descriptor-indexing support, and it is not a drop-in replacement for the standalone vkd3d API.

[Source](https://github.com/HansKristian-Work/vkd3d-proton)

#### MoltenVK

**Route:** Vulkan → Metal on macOS, iOS, tvOS, and visionOS · **Status:** Legacy/deprecated · **Type:** Vulkan portability implementation

MoltenVK layers Vulkan 1.4 over Metal and converts SPIR-V shaders to Metal Shading Language. It remains widely used by emulators and cross-platform engines. Khronos has deprecated it and moved the repository to best-effort community maintenance; it is still the recommended option for Intel Macs and iOS, but KosmicKrisp is now preferred on Apple silicon Macs.

[Source](https://github.com/KhronosGroup/MoltenVK)

#### KosmicKrisp

**Route:** Vulkan → Metal 4 on Apple silicon macOS 26+ · **Status:** Active · **Type:** Mesa Vulkan driver

KosmicKrisp is LunarG's Mesa-based Vulkan driver that targets Metal on Apple silicon. It is conformant to Vulkan 1.4, is included with the LunarG Vulkan SDK, and is the recommended Vulkan path for DXVK and VKD3D-Proton on modern Apple silicon. It does not support Intel Macs, requires macOS 26+ and Metal 4, and its iOS build is not yet enabled in the Mesa tree.

[Documentation](https://docs.mesa3d.org/drivers/kosmickrisp.html) · [Vulkan SDK](https://vulkan.lunarg.com/)

#### Zink

**Route:** OpenGL → Vulkan · **Status:** Active · **Type:** Mesa Gallium driver

Zink is a Mesa Gallium driver that emits Vulkan calls instead of targeting a GPU directly. It provides desktop OpenGL on devices that only expose Vulkan, and it is useful on Apple silicon through a Vulkan-on-Metal driver. The achievable OpenGL version depends on the underlying Vulkan driver's features, and performance is usually lower than a native OpenGL driver.

[Documentation](https://docs.mesa3d.org/drivers/zink.html)

#### Game Porting Toolkit

**Route:** Windows games → macOS on Apple silicon (evaluation); Windows game code → native Mac ports · **Status:** Proprietary · **Type:** Apple porting toolkit

Apple's Game Porting Toolkit combines D3DMetal (Direct3D 9/10/11/12 to Metal), a Metal shader converter, profiling tools, and a Wine-based evaluation environment for running Windows game binaries. It is intended to estimate performance and validate shaders before producing a native port, not as a shipping Windows compatibility layer. Results vary by title, and anti-cheat and launchers remain obstacles.

[Documentation](https://developer.apple.com/games/game-porting-toolkit/)

### Virtual machines and full-system emulation

#### lima

**Route:** Linux virtual machines → macOS, Linux, and NetBSD hosts · **Status:** Active · **Type:** Linux VM manager

Lima launches Linux virtual machines with automatic file sharing and port forwarding, in the spirit of WSL2 for macOS. It supports containerd, Docker, Podman, and Kubernetes, and uses QEMU or Apple's Virtualization framework under the hood. It is Linux-guest-only and CLI-first, so it is not a route for Windows or macOS guests.

[Source](https://github.com/lima-vm/lima) · [Website](https://lima-vm.io/)

#### qemu

**Route:** Any supported guest architecture → many host operating systems; full-system and Linux user-mode · **Status:** Mature · **Type:** Emulator and virtual machine monitor

QEMU can emulate a complete machine or run Linux user-mode binaries for another architecture. With KVM, HVF, or another hypervisor it accelerates same-architecture guests to near-native speed; without acceleration it uses TCG dynamic translation. Full-system performance and device emulation vary, and user-mode QEMU only covers the Linux ABI.

[Website](https://www.qemu.org/) · [Source](https://github.com/qemu/qemu)

#### steamac

**Route:** ARM64 SteamOS and Windows/Linux x86 games → macOS 15+ on Apple silicon · **Status:** Active · **Type:** GPU-accelerated SteamOS virtual machine

steamac (distributed as FX Steam Launcher) boots Valve's ARM64 Steam Frame image in a libkrun/Hypervisor.framework VM. Windows games use Proton + FEX, and Linux x86 games use FEX; GPU acceleration runs through Venus and virglrenderer to MoltenVK or KosmicKrisp (macOS 26+) on Metal. It supports Steam Game Mode, the KDE desktop, controllers, and CoreAudio sound. It requires Apple silicon and around 150 GB of free space; DirectX 12 support is limited, first-run shader compilation can cause long stalls, and anti-cheat that blocks VMs will not work. The app downloads SteamOS from Valve after license acceptance; the project is not affiliated with Valve.

[Source](https://github.com/fxgl/steamac) · [Website](https://fxgl.github.io/steamac/)

#### Henge

**Route:** Arm64 macOS → iOS / iPadOS 17+ on A14 / M1 or newer · **Status:** Active · **Type:** Full-system emulator with Arm64-to-Arm64 JIT

Henge boots a complete macOS guest using its own JIT, software MMU, device model, and virtual GPU backed by Metal, rather than QEMU or Virtualization.framework. It downloads Apple's restore image and installs macOS on the device without a Mac. Release 0.1 confirms Sequoia 15.6.1, Safari, Discord, and clipboard/file sharing on an iPhone 17 Pro; iPad support has not been tested on real hardware. It requires sideloading, JIT, and about 43 GB of free storage. Apple Account sign-in fails, graphics compatibility is limited, and emulation is slower than a real Mac; newer macOS versions offered by the installer remain untested. macOS and its boot ROM are downloaded from Apple, not bundled with Henge.

[Source](https://github.com/Leviidev/Henge) · [Architecture](https://github.com/Leviidev/Henge/blob/main/docs/architecture.md) · [0.1 release](https://github.com/Leviidev/Henge/releases/tag/0.1)

#### UTM

**Route:** Windows, Linux, and other operating systems → macOS, iOS, iPadOS, and visionOS · **Status:** Active · **Type:** QEMU frontend and virtual-machine host

UTM wraps QEMU and Apple's Virtualization framework in a native app. It supports more than 30 processor types, uses QEMU TCG for cross-architecture guests, and can boot macOS guests with Virtualization.framework on Apple silicon. On iOS, JIT requires a jailbreak or a workaround; UTM SE is the separate App Store edition; its interpreter supports older guests such as DOS and is slower than JIT.

[Source](https://github.com/utmapp/UTM) · [Website](https://getutm.app/) · [UTM SE App Store](https://apps.apple.com/us/app/utm-se-retro-pc-emulator/id1564628856)

<a name="ps5-linux"></a>

#### ps5-linux-loader

**Route:** Linux → PlayStation 5 Phat, Slim, and Pro on firmware 3.00–13.60 · **Status:** Active · **Type:** Hypervisor exploit and Linux bootloader

ps5-linux uses patched hypervisor vulnerabilities to boot a custom Linux image on a PS5, turning the console into a Linux PC with eight cores, sixteen threads, and access to the GPU. It supports USB and M.2 installation, and can run Steam games and emulators. It requires a jailbroken console on a specific firmware, cannot be downgraded, and sacrifices PSN access. The lead developer stepped away from the scene in 2026, so treat long-term support as uncertain.

[Source](https://github.com/ps5-linux/ps5-linux-loader)

#### vphone-aio

**Route:** iOS 26.1 virtual iPhone → macOS on Apple silicon · **Status:** Experimental · **Type:** All-in-one setup around vphone-cli

vphone-aio automates unpacking, building, and booting a preconfigured vphone-cli environment with a jailbroken iOS 26.1 guest and bootstrap installed, then exposes SSH and VNC connections. The underlying vphone-cli uses Apple's Virtualization.framework and PCC research virtual machines; this is a full-system research route, not a guarantee that arbitrary IPA files work. The bundled setup needs Xcode and command-line dependencies, requires disabling SIP and AMFI protections, and recommends over 128 GB of free space. Its author recommends current vphone-cli for newer updates and support. This entry documents the tooling; verify rights to any bundled system image before using it.

[Source](https://github.com/34306/vphone-aio) · [Upstream vphone-cli](https://github.com/Lakr233/vphone-cli)

#### SteamOSforAlioth

**Route:** SteamOS (ARM64) → Redmi K40 / POCO F3 (alioth, Snapdragon 870), replacing Android · **Status:** Experimental · **Type:** Device port

SteamOSforAlioth boots Valve's ARM64 SteamOS on the 2021 Redmi K40 / POCO F3, with a mainline Linux 7.2.8 kernel, Adreno 650 through Mesa Turnip, and x86 games through FEX and Proton 11 ARM64. Game Mode, touch, speakers, Wi-Fi and Bluetooth, controllers, battery, charging, and USB-C host mode work; microphone, camera, NFC, FM, and IR do not, and Android dual boot is out of scope. Installing it erases the userdata partition and prevents Android from booting. There are no prebuilt images, so you must build it from your own phone's firmware. It is a personal port of one device, not a supported distribution.

[Source](https://github.com/ShouChenICU/SteamOSforAlioth)

#### krun-gaming

**Route:** Steam Windows games → Apple silicon Macs · **Status:** See upstream · **Type:** Linux gaming VM

Runs Steam and Proton inside a local Linux microVM. Upstream has tested Banished on M1 Pro.

[Source](https://michaellocher.github.io/krun-gaming/) · [Source](https://github.com/michaellocher/krun-gaming)

#### VirtualBox

**Route:** x86/x64 guests → Windows, Linux, and Intel macOS; Arm guests → macOS on Apple silicon and Windows on Arm (7.2+) · **Status:** Mature · **Type:** Hypervisor

VirtualBox is a general-purpose desktop hypervisor. Version 7.2 added macOS on Apple silicon and Windows on Arm as hosts, including Windows 11 Arm guests. It does not officially emulate x86 guests on Arm hosts; use UTM or QEMU for that. Graphics acceleration and guest additions vary by host and guest combination.

[Website](https://www.virtualbox.org/) · [7.2 announcement](https://blogs.oracle.com/virtualization/oracle-virtualbox-72)

#### Parallels Desktop

**Route:** Windows 11 Arm, Linux, and macOS guests → macOS on Apple silicon and Intel · **Status:** Proprietary · **Type:** Desktop hypervisor

Parallels Desktop runs Windows 11 Arm on Apple silicon with Microsoft authorization, and Windows 11 x64 on Intel Macs. On Apple silicon, x86/x64 Windows applications run through Windows' built-in Prism emulation inside the Arm VM; Parallels Desktop 26 also has a preview of x86_64 VM emulation for some guests. It offers deep macOS integration and a guided Windows installer. It is commercial, and nested virtualization, drivers, and anti-cheat may not work.

[Website](https://www.parallels.com/products/desktop/) · [System requirements](https://kb.parallels.com/en/124223)

#### VMware Fusion

**Route:** Windows 11 Arm and Arm Linux guests → macOS on Apple silicon; x86/x64 guests → Intel Macs · **Status:** Proprietary (free for personal and commercial use) · **Type:** Desktop hypervisor

VMware Fusion Pro runs Arm guests on Apple silicon and x86/x64 guests on Intel Macs. It cannot run x86 operating systems in virtual machines on Apple silicon; Windows 11 Arm can run x86/x64 applications through Prism. Broadcom now makes Fusion Pro free for personal, commercial, and educational use, but downloads require a Broadcom account. Graphics acceleration and guest integration vary by configuration.

[Website](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion) · [Apple silicon notes](https://knowledge.broadcom.com/external/article/315602)

#### SteamOS

**Route:** SteamOS as a host for Windows/Linux games and emulators; SteamOS as an x86 virtual-machine guest · **Status:** Active · **Type:** Linux gaming operating system

SteamOS 3 is Valve's Arch-based Linux distribution for Steam Deck, Steam Machine, and AMD-powered handhelds and desktops. As a host it runs Windows games through Proton, Linux games natively, and emulators; as a guest it can be installed in QEMU/KVM, VirtualBox, or VMware on x86 hosts. SteamOS 3.9 added improved VM-guest support with accelerated virtio-gpu and venus graphics, but Valve does not provide a general-purpose VM image. Official installation targets AMD hardware; Intel and NVIDIA support is still being developed.

[Website](https://store.steampowered.com/steamos/) · [Installation FAQ](https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227) · [SteamOS 3.9 notes](https://steamcommunity.com/games/1675200/announcements/detail/687519694976975288)

#### Apple Virtualization (Linux)

**Route:** Linux arm64 and Linux x86-64 applications → Apple silicon Macs · **Status:** See upstream · **Type:** Local Linux VM

Boot an Arm Linux guest locally. Apple documents x86-64 user-program translation; this does not establish GPU support or gameplay for any particular title.

[Source](https://developer.apple.com/documentation/virtualization/running-intel-binaries-in-linux-vms)

### Browser and WebAssembly

#### wasmtime

**Route:** WebAssembly modules → Windows, Linux, and macOS; embeddable in applications · **Status:** Mature · **Type:** WebAssembly runtime

Wasmtime is a fast, secure, standards-compliant WebAssembly runtime from the Bytecode Alliance. It supports WASI and can run WebAssembly workloads outside the browser or embed them in a host application. It runs WebAssembly, not x86 or operating-system binaries directly; you need a WebAssembly-compiled guest or a runtime such as v86 compiled to Wasm.

[Source](https://github.com/bytecodealliance/wasmtime) · [Website](https://wasmtime.dev/)

#### wasmdroid

**Route:** Android 15, 16, and 17 and arm64 APKs → web browsers · **Status:** Active · **Type:** WebAssembly Linux kernel and arm64 JIT

wasmdroid boots LineageOS inside a local browser tab and can install APKs. It uses unkernel's WebAssembly Linux kernel and JIT translation of arm64 userspace to WebAssembly, with OpenGL ES routed through virgl to WebGL 2. The first launch needs about 400 MB of downloads up front, and the guest uses about 2 GB of memory before browser overhead. Only arm64 apps are supported, and iPhone and iPad are not supported yet.

[Source](https://github.com/Aditya1404Sal/wasmdroid) · [Website](https://wasmdroid.dev/)

#### v86

**Route:** x86 PC operating systems → web browsers · **Status:** Active · **Type:** x86-to-WebAssembly JIT

v86 emulates an x86-compatible CPU and PC hardware in the browser. It boots 32-bit Linux distributions, DOS, Windows 1.01 through 2000, Android-x86, and other x86 systems. It is a full PC emulator, not a Linux ABI layer. 64-bit kernels are not supported, performance is modest, and there is no GPU passthrough.

[Source](https://github.com/copy/v86) · [Demo](https://copy.sh/v86/)

#### wxa-runner

**Historical route:** WeChat Mini Program projects and compiled output → Chrome · **Status:** Legacy (withdrawn) · **Type:** Browser runtime using WeChat's official base library

wxa-runner previously ran WeChat Mini Programs in Chrome. The maintainer withdrew the code, documentation, and npm package in November 2026. This entry is retained for historical reference.

[Maintainer's withdrawal notice](https://github.com/open-wxa/wxa-runner/blob/main/README.md)

<a name="cheerpx"></a>

#### cheerpx-meta

**Route:** 32-bit x86 Linux binaries and distributions → web browsers · **Status:** Proprietary · **Type:** x86 virtualization in WebAssembly

CheerpX runs unmodified x86 Linux binaries in a WebAssembly sandbox, implements Linux system calls, and can boot complete distributions. It is designed for secure execution of untrusted code in the browser. Only 32-bit x86 is supported, 3D acceleration is not available, and commercial use requires a license.

[Source](https://github.com/leaningtech/cheerpx-meta) · [Website](https://leaningtech.com/cheerpx/)

#### JSLinux

**Route:** x86/x86-64 and RISC-V Linux, Windows 2000, and FreeDOS → web browsers · **Status:** Active · **Type:** Browser-based PC emulator

JSLinux is Fabrice Bellard's collection of emulated systems that run entirely in the browser. It includes x86_64 Alpine Linux with AVX-512 and APX support, 32-bit Alpine with a graphical environment, Windows 2000, FreeDOS, and RISC-V Linux images. It is a technical demonstration and lightweight sandbox, not a general-purpose desktop replacement.

[Website](https://bellard.org/jslinux/)

### Game console and computer emulators

#### pcsx2

**Route:** PlayStation 2 → Windows, Linux, and macOS · **Status:** Mature · **Type:** Console emulator

PCSX2 has more than 20 years of development and runs most PS2 games at full speed, with more than 2,500 titles tested in its compatibility database. It requires a PS2 BIOS dump and offers Vulkan, Direct3D 12, and OpenGL backends. Per-game settings are often needed; check the current macOS requirements before installing.

[Source](https://github.com/PCSX2/pcsx2) · [Website](https://pcsx2.net/) · [Compatibility](https://pcsx2.net/compat/)

#### RetroArch

**Route:** Many classic consoles and computers → Windows, Linux, macOS, Android, iOS, Switch, PS5 homebrew, and more · **Status:** Mature · **Type:** libretro frontend

RetroArch is the main frontend for the libretro API, with cores for NES, SNES, GB/GBC/GBA, DS, N64, PlayStation, PS2, PSP, arcade, DOS, and other systems. It provides shaders, netplay, rewind, and a consistent controller interface. Core quality varies, some cores need BIOS/firmware, and iOS App Store builds are constrained by JIT rules. The PS5 port is an alpha homebrew project. The App Store iPhone/iPad release has its own core list; PS2, 3DS, GameCube, Wii and Dreamcast are not listed for that build.

[Source](https://github.com/libretro/RetroArch) · [Website](https://www.retroarch.com/) · [Cores](https://docs.libretro.com/) · [iPhone / iPad core list](https://apps.apple.com/us/app/retroarch/id6499539433)

#### rpcs3

**Route:** PlayStation 3 → Windows, Linux, macOS, and FreeBSD · **Status:** Mature · **Type:** Console emulator and debugger

RPCS3 is the leading open-source PS3 emulator, with PPU and SPU recompilers and a Vulkan renderer. It is CPU-intensive and compatibility varies by title, but the compatibility list is extensive. It requires PS3 firmware and legally obtained game dumps.

[Source](https://github.com/RPCS3/rpcs3) · [Website](https://rpcs3.net/)

#### ppsspp

**Route:** PlayStation Portable → Windows, macOS, Linux, Android, and iOS · **Status:** Mature · **Type:** Console emulator

PPSSPP is a high-level PSP emulator that does not require a BIOS. It supports Vulkan, OpenGL, and Direct3D 11, and has official Arm64 Windows builds. Compatibility is good for most titles, and the project maintains a community compatibility database. iOS builds have JIT and App Store restrictions.

[Source](https://github.com/hrydgard/ppsspp) · [Website](https://www.ppsspp.org/) · [Compatibility](https://report.ppsspp.org/games) · [Official iOS downloads](https://www.ppsspp.org/download/)

#### shadPS4

**Route:** PlayStation 4 → Windows, Linux, and macOS on Apple silicon · **Status:** Active · **Type:** Console emulator

shadPS4 is an early PS4 emulator written in C++. It executes the PS4's x86-64 code and uses Vulkan for graphics, with a community compatibility list. Many games still fail to boot or render correctly. The macOS build requires macOS 26.0 or later and does not support Intel Macs.

[Source](https://github.com/shadps4-emu/shadPS4) · [Compatibility](https://github.com/shadps4-compatibility/shadps4-game-compatibility)

#### dolphin

**Route:** GameCube and Wii → Windows, Linux, macOS, and recent Android · **Status:** Mature · **Type:** Console emulator

Dolphin emulates the GameCube and Wii with JIT recompilers for x86-64 and Arm64, and supports Direct3D 11/12, OpenGL, Vulkan, and Metal backends. It is one of the most mature console emulators and includes enhancements such as higher resolutions and widescreen. Android performance depends heavily on the GPU driver; there is no official iOS build.

[Source](https://github.com/dolphin-emu/dolphin) · [Website](https://dolphin-emu.org/)

#### duckstation

**Route:** PlayStation 1 → Windows, Linux, and macOS · **Status:** Active · **Type:** Console emulator

DuckStation is a PS1 emulator focused on accuracy, speed, and a modern frontend. It has a CPU recompiler for x86-64, Arm, and RISC-V, hardware rendering through Direct3D 11/12, OpenGL, Vulkan, and Metal, plus upscaling, PGXP, and save states. It requires a PS1 or PS2 BIOS image. It does not run PS2 games; use PCSX2 or NetherSX2 for those.

[Source](https://github.com/stenzek/duckstation)

#### Cemu

**Route:** Wii U → Windows, Linux, and macOS (experimental) · **Status:** Active · **Type:** Console emulator

Cemu emulates the Wii U and supports Vulkan and OpenGL rendering. The native macOS build is experimental and is known to have performance issues due to MoltenVK and Rosetta on Apple silicon. It requires legally dumped game files and keys, and online functionality is not a priority.

[Source](https://github.com/cemu-project/Cemu) · [Website](https://cemu.info/)

#### mgba

**Route:** Game Boy, Game Boy Color, and Game Boy Advance → Windows, macOS, Linux, Android, Switch, 3DS, Vita, Wii, and PS5 through RetroArch · **Status:** Mature · **Type:** Console emulator

mGBA is an accurate GBA emulator that also supports GB and GBC games. It includes link cable support, real-time clock, solar sensor, Game Boy Camera/Printer, e-Reader, Lua scripting, and GDB debugging. A few mappers are only partially supported. It is the recommended GBA core for RetroArch, which is how GBA games reach the Switch and PS5.

[Source](https://github.com/mgba-emu/mgba) · [Website](https://mgba.io/) · [Downloads](https://mgba.io/downloads.html)

#### azahar

**Route:** Nintendo 3DS → Windows, Linux, macOS, and Android · **Status:** Active · **Type:** Console emulator

Azahar is a community continuation of Citra and emulates the Nintendo 3DS with higher resolutions, modern controllers, and save states. It is available for Windows, Linux, macOS (universal, Arm64, and x86-64 builds), and Android. It requires 3DS game dumps and, in some cases, system files. Compatibility varies by title, and it is not affiliated with Nintendo.

[Source](https://github.com/azahar-emu/azahar) · [Website](https://azahar-emu.org/)

#### Provenance

**Route:** Selected consoles and home computers → iPhone / iPad · **Status:** Active · **Type:** Multi-system emulator

The iPhone and iPad App Store release enumerates supported systems. Emulation, firmware requirements, and performance vary by core and device. Check the relevant system notes; do not infer that every core is available in every build or on Apple TV.

[Source](https://github.com/Provenance-Emu/Provenance) · [App Store systems](https://apps.apple.com/us/app/provenance-app/id1596862805) · [System notes](https://provenance-emu.com/systems/)

#### sharpemu

**Route:** PlayStation 5 → Windows and Linux · **Status:** Active · **Type:** PS5 emulator

Experimental C# PS5 emulator on Windows and Linux using Vulkan. Upstream documents an experimental PS4 backward-compatibility mode, without a general playable claim. The separately maintained Mac fork uses a different graphics backend and focuses on PS5.

[Source](https://github.com/sharpemu/sharpemu) · [Compatibility](https://sharpemu.app/compatibility/)

#### Vita3K

**Route:** PlayStation Vita → Windows, Linux, macOS, and Android · **Status:** Active · **Type:** Console emulator

Vita3K is an experimental PS Vita emulator that runs most homebrew and many commercial games. It supports Windows, Linux, macOS, and Android, and maintains separate homebrew and commercial compatibility lists. It requires Vita firmware and legally obtained game dumps. Performance and compatibility vary significantly by title and GPU.

[Source](https://github.com/Vita3K/Vita3K) · [Website](https://vita3k.org/)

#### xemu

**Route:** Original Xbox → Windows, Linux, and macOS · **Status:** Active · **Type:** Console emulator

xemu emulates the original Xbox, including its NVIDIA GPU and Pentium III CPU. It requires an Xbox BIOS/MCPX boot ROM and game dumps, and supports Vulkan and OpenGL rendering. It does not run Xbox 360 software; use Xenia or XenonRecomp-based ports for that.

[Source](https://github.com/xemu-project/xemu) · [Website](https://xemu.app/)

#### dosbox-x

**Route:** DOS, Windows 3.x/9x/ME, and NEC PC-98 software → Windows, Linux, and macOS · **Status:** Active · **Type:** PC emulator

DOSBox-X is a DOSBox fork focused on accurate emulation and configurability. It runs DOS games and applications, Windows 3.x/9x/ME, DOS/V, and PC-98 software, and exposes many hardware and configuration options. It is not a general Windows application runner, and accurate emulation is CPU-intensive.

[Source](https://github.com/joncampbell123/dosbox-x) · [Website](https://dosbox-x.com/)

#### flycast

**Route:** Sega Dreamcast, Naomi, Naomi 2, and Atomiswave → Windows, Linux, macOS, Android, Switch, and Xbox · **Status:** Active · **Type:** Console emulator

Flycast is a multi-platform Dreamcast and arcade emulator derived from reicast. It supports Dreamcast, Naomi, Naomi 2, and Atomiswave, with Vulkan, OpenGL, or Direct3D backends depending on the platform. It is available on Windows, Linux, macOS, Android, Switch, and Xbox. It requires game dumps and, for some arcade titles, BIOS files.

[Source](https://github.com/flyinghead/flycast) · [Builds](https://flyinghead.github.io/flycast-builds/)

<a name="play"></a>

#### Play-

**Route:** Selected PlayStation 2 titles → iOS/iPadOS and desktop builds · **Status:** Active · **Type:** PlayStation 2 emulator

Play! publishes a non-App-Store iOS build for iPhone and iPad in addition to desktop builds. The mobile build depends on JIT; actual compatibility depends on the OS, device and game. The App Store release of RetroArch does not list PS2.

[Official downloads](https://purei.org/downloads.php) · [Source](https://github.com/jpd002/Play-)

#### KytyPS5

**Route:** PlayStation 5 → Windows and Linux; macOS experimentally through Rosetta 2 and MoltenVK · **Status:** Active · **Type:** PS5 translation layer

KytyPS5 is a free and open-source PS5 translation layer derived from Kyty. It executes native PS5 code and targets Vulkan 1.3, with Windows and Linux as the primary platforms. Some 2D and Unreal/Unity titles reach menus or gameplay, but most of the library does not run well. The macOS build is x86-64 and runs under Rosetta 2 on Apple silicon.

[Source](https://github.com/KytyPS5/KytyPS5) · [Website](https://kytyps5.github.io/)

#### melonDS

**Route:** Nintendo DS → Windows, Linux, macOS, and Android · **Status:** Active · **Type:** Console emulator

melonDS emulates the Nintendo DS and DSi, with an OpenGL renderer and support for direct game boot or firmware boot. Firmware boot requires a BIOS/firmware dump from an original DS or DS Lite; DSi and 3DS firmware dumps are only suitable for direct boot. Some DSi features and Wi-Fi behavior remain incomplete.

[Source](https://github.com/melonDS-emu/melonDS) · [Website](https://melonds.kuribo64.net/)

#### Delta

**Route:** NES, SNES, N64, GB/GBC, GBA, DS, and Genesis → iOS and iPadOS · **Status:** Active · **Type:** Multi-system emulator frontend

Delta is a non-jailbroken iOS/iPadOS emulator with a native interface, controller support, save states, cheats, fast-forward, and Delta Sync. It bundles mature cores: Nestopia, Snes9x, mupen64plus, Gambatte, visualboyadvance-m, melonDS, and Genesis Plus GX (Genesis support is in beta). It is distributed through AltStore and the App Store where available. It requires your own game dumps.

[Source](https://github.com/rileytestut/Delta) · [Website](https://deltaemulator.com/) · [App Store](https://apps.apple.com/us/app/delta-game-emulator/id1048524688)

<a name="ps5-retroarch"></a>

#### PS5_RetroArch

**Route:** GBA, DS, PS1, PS2, PSP, and other classic systems → jailbroken PlayStation 5 · **Status:** Active · **Type:** Native RetroArch homebrew

PS5 RetroArch is a native RetroArch homebrew title for jailbroken PS5 consoles, with native Vulkan rendering, fifteen release cores, and a local WebUI. The core list includes mGBA for Game Boy/GBC/GBA and LRPS2 for PlayStation 2. It is an alpha release, requires a jailbreak and your own content/BIOS/firmware, and does not run PS5 games.

[Source](https://github.com/mihawk-99/PS5_RetroArch) · [Mirror](https://github.com/SocialMDev/ps5_retroarch)

#### sharpemu-mac

**Route:** PlayStation 5 → macOS · **Status:** Active · **Type:** PS5 emulator with direct Metal

Experimental PS5-only Mac fork with direct Metal V2 (no Vulkan or MoltenVK); its x86-64 build uses Rosetta 2 on Apple silicon. This is not a PS4 host.

[Source](https://github.com/sharpemu/sharpemu-mac)

#### MAME4iOS

**Route:** Supported arcade boards and games → iPhone / iPad · **Status:** Active · **Type:** Arcade emulator

This MAME port has distinct iOS and iPadOS builds. Check the MAME version and matching game set. The project publishes other Apple builds separately; Apple TV results are not iPhone compatibility evidence.

[Website](https://mame4ios.app/) · [Source](https://github.com/yoshisuga/MAME4iOS) · [Releases](https://github.com/yoshisuga/MAME4iOS/releases)

#### NetherSX2-classic

**Route:** PlayStation 2 → Android on Arm · **Status:** Active · **Type:** Android emulator build

NetherSX2-classic is a community continuation of AetherSX2, itself based on PCSX2, for Android. It fixes RetroAchievements notifications, updates the game database and controller support, adds widescreen patches, and resigns the APK so Play Store updates cannot overwrite it. It requires a PS2 BIOS and game dumps. It is a patched build rather than an upstream emulator, and compatibility depends on the device GPU and driver.

[Source](https://github.com/Trixarian/NetherSX2-classic)

#### xenia

**Route:** Xbox 360 → Windows and Linux · **Status:** Experimental · **Type:** Console emulator

Xenia is an experimental Xbox 360 emulator with Windows and Linux builds. It runs a number of retail games and maintains a public compatibility list, but compatibility and performance vary widely. It requires legally obtained game dumps and, in some cases, Xbox 360 system files. It does not run original Xbox games; use xemu for those.

[Source](https://github.com/xenia-project/xenia) · [Website](https://xenia.jp/)

<a name="dolphinios"></a>

#### dolphin-ios

**Route:** GameCube / Wii → compatible iPhone / iPad (JIT-dependent beta) · **Status:** Experimental · **Type:** Dolphin-based console emulator

The project publishes a GameCube and Wii port for iOS and iPadOS. It's a separate project from desktop Dolphin. It requires JIT on supported system and device combinations; compatibility and performance vary by game.

[Project](https://dolphinios.oatmealdome.me/about) · [Official beta releases](https://github.com/OatmealDome/dolphin-ios/releases)

[Source](https://github.com/OatmealDome/dolphin-ios)

#### OpenEmu

**Route:** Classic consoles and handhelds → macOS · **Status:** See upstream · **Type:** Multi-system emulator

A Mac game library with integrated emulator cores. Supported systems depend on the installed core.

[Source](https://github.com/OpenEmu/OpenEmu/wiki#supported-systems) · [Source](https://github.com/OpenEmu/OpenEmu)

#### Folium

**Route:** Selected Nintendo and Sega systems, WonderSwan, ColecoVision and PS1 → iPhone / iPad · **Status:** Active · **Type:** Multi-system emulator

The App Store build lists 3DS, DS, Game Boy variants, NES, SNES, Genesis, WonderSwan, ColecoVision and PlayStation 1. Supported does not mean every title runs well on every device, particularly for 3DS.

[App Store](https://apps.apple.com/us/app/folium/id6498623389)

#### iFly

**Route:** Dreamcast and selected NAOMI / Atomiswave → iPhone / iPad (beta) · **Status:** Experimental · **Type:** Flycast-based console and arcade emulator

iFly is the Provenance team's separate Flycast-based Apple port. The developer publishes an iOS test or standalone build outside the App Store. Do not treat its support as a current upstream Flycast iOS release or infer Naomi 2 support.

[Website](https://ifly-emu.com/) · [Developer release notes](https://provenance-emu.com/blog/2026/10/14/october-update-icube-and-ifly-on-testflight-provenance-3.4-and-a-virtual-jaguar-desktop-app/)

#### Ryujinx

**Route:** Nintendo Switch 1 → Windows, Linux, and macOS · **Status:** Legacy (community fork active) · **Type:** Console emulator

Ryujinx is a C# Nintendo Switch emulator known for accuracy. The original project was discontinued in October 2024; the Ryubing community fork continues at `git.ryujinx.app`, with Vulkan, OpenGL, and Metal (through MoltenVK) rendering and a compatibility list of roughly 4,300 tested titles. It requires Switch firmware and keys dumped from your own console. There is no official Android build.

[Website](https://ryujinx.app/) · [Source (Ryubing fork)](https://git.ryujinx.app/projects/Ryubing)

#### Eden

**Route:** Nintendo Switch 1 → Windows, Linux, macOS, and Android · **Status:** Active · **Type:** Console emulator

Eden is a community Switch emulator derived from Yuzu. It is developed on its own Forgejo instance after Nintendo DMCA takedowns removed the project from GitHub, and it offers Vulkan rendering and Android builds. It requires firmware and keys, compatibility varies by title, and there is no iOS build.

[Website](https://eden-emu.dev/) · [Source](https://git.eden-emu.dev/eden-emu/eden)

#### ProsperoEden

**Route:** Nintendo Switch 1 games → jailbroken PlayStation 5 · **Status:** Experimental · **Type:** PS5 port of the Eden emulator

ProsperoEden is an unofficial PS5 port of Eden, packaged as native PS5 homebrew. It uses a Vulkan renderer running on a PS5 Mesa/RADV port, and requires a jailbreak plus your own firmware, keys, and game files. Early reports show lighter titles running around 40 FPS while heavier games struggle. It is alpha software and does not work with PSN.

[Source](https://github.com/Swordpdf/ProsperoEden)

#### Lakka

**Route:** RetroArch/Linux → Nintendo Switch 1 (Switchroot L4T Lakka beta), PCs, and single-board computers · **Status:** Active · **Type:** RetroArch-based Linux distribution

Lakka is a lightweight LibreELEC-based distribution built around RetroArch. On Switch 1 it is installed through Switchroot and hekate on an unpatched console, and it is one of the ways to turn the console into a RetroArch host. Switchroot also offers Android, L4T Ubuntu, and L4T Fedora. These routes are community projects: they require an unpatched console, can be fragile, and are not supported by Nintendo.

[Website](https://www.lakka.tv/) · [Switch guide](https://www.lakka.tv/doc/Nintendo-Switch/) · [Switchroot FAQ](https://wiki.switchroot.org/wiki/faq)

### Game engine reimplementations

#### openmw

**Route:** The Elder Scrolls III: Morrowind → Windows, macOS, and Linux · **Status:** Mature · **Type:** Game engine reimplementation

OpenMW is an open-source reimplementation of Morrowind's engine. It loads the original game data, adds improved graphics and UI, and supports mods, but mod compatibility is not perfect because OpenMW's script compiler is stricter than the original. It requires a legitimate Morrowind installation and does not support 32-bit platforms.

[Source](https://github.com/OpenMW/openmw) · [Website](https://openmw.org/)

#### scummvm

**Route:** Classic adventure games and supported engines → Windows, macOS, Linux, Android, iOS, and consoles · **Status:** Mature · **Type:** Game engine reimplementation

ScummVM reimplements the engines of hundreds of adventure games, including SCUMM, Sierra, and other classic engines, and runs the original game data. It is not an emulator and does not include games. Compatibility is tracked per title, and only supported games work.

[Source](https://github.com/scummvm/scummvm) · [Website](https://www.scummvm.org/) · [Compatibility](https://www.scummvm.org/compatibility/) · [App Store](https://apps.apple.com/us/app/scummvm/id6446184412)

### Static recompilation and native ports

#### nxnative

**Route:** Tested Nintendo Switch 1 games → Apple silicon Mac, iPhone and iPad; tested Switch 2 games → Mac · **Status:** Active · **Type:** Native porting toolkit

nxnative runs selected Switch games natively on Apple silicon. Its tested-games notes include original Switch games and separate Switch 2 Mac gameplay reports, including Donkey Kong Bananza. Some tests cover only the opening (for example, Final Fantasy VII Rebirth through Sector 0). For iPhone and iPad, check the specific title and device.

[Source](https://github.com/seedds/nxnative) · [Tested games](https://github.com/seedds/nxnative#games)

#### MacNativeGames

**Route:** Selected Nintendo Switch 1 games and Switch 2 games → Apple silicon Mac; Breath of the Wild 1.6 and Tears of the Kingdom → iPhone/iPad · **Status:** Active · **Type:** Native port builder

MacNativeGames provides native Apple silicon builds for Breath of the Wild 1.6.0/1.9.0, Tears of the Kingdom 1.0.0/1.2.1/1.4.3, and an early Super Mario Odyssey port. The Switch 2 Ocarina of Time port reached Kokiri Forest and village with save reload on an M4 Mac; no full playthrough was reported. Its Mac builds target macOS 26 or later. Other experimental Switch 2 Mac runs include early Donkey Kong Bananza gameplay and the opening of Pokémon Pokopia.

[Source](https://github.com/ly05010419/MacNativeGames) · [Ocarina of Time on Mac](https://github.com/ly05010419/MacNativeGames/blob/main/games/oot/README.md) · [Experimental Switch 2 tests](https://github.com/ly05010419/MacNativeGames/blob/main/README.md#switch-2-games-experimental)

#### NX2Apple

**Route:** Tested Nintendo Switch 1 and Switch 2 games → native Apple silicon Mac apps; selected titles → iPhone/iPad · **Status:** Active · **Type:** Native port builder (nxnative fork)

NX2Apple adds a graphical Mac builder and launcher to nxnative. Its compatibility list documents actual Mac gameplay, including Switch 1 Hades II and the opening and first save of Tears of the Kingdom – Nintendo Switch 2 Edition. An available profile does not imply gameplay was tested; phone and tablet results are recorded separately. The Switch 2 Donkey Kong Bananza was also played on iPhone and iPad; Fire Emblem Fortune’s Weave has an iPhone report.

[Source](https://github.com/LNPANDY/NX2Apple) · [Game compatibility](https://github.com/LNPANDY/NX2Apple/blob/main/GAMES.md)

#### S2Arm

**Route:** Nintendo Switch 1 games (AArch64) → native Apple silicon Mac and iPhone/iPad; Switch 2 Ocarina of Time and Donkey Kong Bananza → iPhone · **Status:** Active · **Type:** Native port builder and runtime

S2Arm rewrites game code to ARM64 ahead of time, translates graphics directly to Metal, and supplies native system services, with multiple games in one app. It targets Apple silicon Macs on macOS 15+ and A14/M1-or-newer iPhones/iPads on iOS/iPadOS 18+. The Mac launcher builds and plays locally; the Windows launcher builds for iPhone/iPad, but upstream has not verified Windows-to-device installation end to end. Android and HarmonyOS are announced but not yet available. You need your own legally obtained games and keys; Mac-to-iOS builds also require Xcode and signing. It does not support 32-bit games or games requiring a 36-bit address space, and some titles still fail to build or start. Upstream also reports the Switch 2 edition of Ocarina of Time and Donkey Kong Bananza reaching gameplay on an iPhone 17 Pro Max; this is limited title/device evidence, not general Switch 2 compatibility.

[Source](https://github.com/jhaizhou-ops/S2Arm) · [Releases](https://github.com/jhaizhou-ops/S2Arm/releases) · [Validation evidence](https://github.com/jhaizhou-ops/S2Arm/blob/main/docs/validation/EVIDENCE.md)

#### SavageWindRecomp

**Route:** The Legend of Zelda: Breath of the Wild (Switch 1.8.2) → native Windows and Linux · **Status:** Active · **Type:** Static recompilation port

Savage Wind Recomp is a work-in-progress static recompilation of Breath of the Wild (Switch 1.8.2) into a native Windows/Linux application. It recompiles the game's AArch64 code locally from your own extracted ExeFS and RomFS, translates NVN graphics to Vulkan, and adds PC options such as 60/120 fps, internal resolution up to 4K, FSR 1, keyboard and mouse, and controller support. The opening and Great Plateau are playable; the rest of the game is untested. It requires Windows 10+ with AVX2 or Linux x86-64, Vulkan 1.3, about 35 GB of free space, and your own 1.8.2 game files. The project states that nearly all of its code, tooling, reverse engineering, and documentation were written by an AI under human direction, testing, and review; treat it as an alpha.

[Source](https://github.com/Revivedx/SavageWindRecomp)

<a name="oppo-pad-mini-macos"></a>

#### OPPO-Pad-Mini-macOS-Release

**Route:** ARM64e macOS 27.3 → OPPO Pad Mini (OPD2515, Snapdragon 8 Gen 5) · **Status:** Active · **Type:** Bare-metal OS port

The project boots macOS directly on the tablet using the UniXNU boot chain and device-specific drivers, with Android dual boot. Its authors demonstrate high-refresh OLED, touch, and stylus input on hardware. Public validation covers only OPD2515; setup requires an unlocked bootloader and dedicated storage, and the project boot package does not include the full macOS system.

[Project](https://github.com/GuangYiDing/OPPO-Pad-Mini-macOS-Release)

#### SpartanPort

**Route:** PS4 → Windows / Linux · **Status:** Active · **Type:** Same-architecture native port

Single-title PC port of the PS4 God of War III Remastered for x86-64 Windows, with experimental Linux AppImage. Not an Arm recompiler.

[Source](https://github.com/FelipePrado0/SpartanPort)

#### totk-pc-recomp

**Route:** Switch 1 → Windows, Linux · **Status:** Active · **Type:** Static recompilation

Native x86-64 Windows and Linux builds of Tears of the Kingdom, supporting game updates 1.1.0, 1.2.1 and 1.4.3. Maintainers describe it as playable, with graphics bugs and crashes still expected.

[Source](https://github.com/valentderah/totk-pc-recomp)

<a name="driveclub-native-port"></a>

#### driveclub-recomp

**Route:** PlayStation 4 → Windows, Linux, Apple silicon macOS (experimental) · **Status:** Active · **Type:** Native port

The v0.5.0 release lists native Windows and Linux builds plus experimental Apple silicon macOS support. The release notes lower performance on base M1 and omitted geometry-shader effects; it does not establish a uniform translation method across hosts.

[Source](https://github.com/OverkillLabs3/driveclub-recomp) · [Release notes](https://github.com/OverkillLabs3/driveclub-recomp/releases/tag/v0.5.0)

#### super-odyssey-pc-recomp

**Route:** Switch 1 → Windows, Linux, SteamOS, Apple silicon macOS (experimental) · **Status:** Active · **Type:** Static recompilation

Targets Super Mario Odyssey 1.0.0 and 1.4.1 on Windows and Linux including Steam Deck. The release gate explicitly checks the Windows build reaches the first kingdom; the Apple silicon macOS build is experimental.

[Source](https://github.com/Simon3Sarkis/super-odyssey-pc-recomp)

<a name="gravity-rush-2-native-port"></a>

#### GR2port

**Route:** PlayStation 4 → Windows x86-64, Linux x86-64/ARM64, macOS ARM64, Android ARM64 · **Status:** Active · **Type:** Native port with ARM64 static recompilation

Uses direct x86-64 execution with a runtime on Windows and Linux x86-64, and ahead-of-time translation for Linux, macOS and Android ARM64 builds. The ARM64 project notes a small runtime fallback; this is not the same method on every host.

[Source](https://github.com/junminlee2004/GR2port)

#### Bloodborne-Android

**Route:** PS4 → Android · **Status:** Active · **Type:** Single-game AOT port

Experimental AOT port of Bloodborne PS4 v1.09 for Snapdragon/Adreno Android devices. The app and rebuild tool are separate; Mali is not supported.

[Source](https://github.com/ducvd89/Bloodborne-Android) · [Rebuild tool](https://github.com/ducvd89/Bloodborne-android-rebuild-tool)

#### UnleashedRecomp

**Route:** Sonic Unleashed (Xbox 360) → Windows and Linux · **Status:** Active · **Type:** Static recompilation port

Unleashed Recompiled is an unofficial PC port of the Xbox 360 version of Sonic Unleashed, built with XenonRecomp and XenosRecomp. It adds high frame rates, ultrawide support, improved performance, and modding. It requires US or EU game files; the Japanese version is not supported, and the CPU must support AVX.

[Source](https://github.com/hedge-dev/UnleashedRecomp)

<a name="xenoblade-chronicles-3-recomp"></a>

#### xc3-recomp

**Route:** Switch 1 → Windows · **Status:** Active · **Type:** Static recompilation

Native Windows x86-64 gameplay is reported, including story scenes and battles. Linux builds and boots in the test setup; gameplay on a real Linux GPU and Steam Deck remains unverified.

[Source](https://github.com/jmars125/xc3-recomp)

#### pcrecomp

**Route:** Legacy DOS / Windows → C and per-port runtimes · **Status:** Active · **Type:** Static recompilation toolkit

A shared toolchain and runtime for statically translating legacy DOS and Windows programs to C. It is used by game-specific ports such as Red Alert 2 Recomp; host support depends on the individual port.

[Source](https://github.com/sp00nznet/pcrecomp)

<a name="liftoff--orbitals-pc-recomp"></a>

#### OrbitalsPCRecomp

**Route:** Switch 2 → Windows, Linux, SteamOS · **Status:** Active · **Type:** Static recompilation

Unofficial native Orbitals port based on SwitchRecomp for Windows and Linux, including Steam Deck. Version 0.1.6 documents remaining renderer issues on some GPUs; desktop and handheld validation is not identical.

[Source](https://github.com/Dimi-Sama/OrbitalsPCRecomp) · [Release notes](https://github.com/Dimi-Sama/OrbitalsPCRecomp/blob/main/docs/RELEASE_NOTES_v0.1.6.md)

#### N64Recomp

**Route:** Nintendo 64 binaries → C code → native executables on any platform · **Status:** Active · **Type:** Static recompiler

N64Recomp translates N64 machine code into C that can be compiled for modern platforms. It supports relocatable overlays and RSP microcode, and it is the foundation of Zelda 64: Recompiled. It is a tool for producing ports, not a general-purpose emulator: each game needs metadata, analysis, and often runtime work.

[Source](https://github.com/N64Recomp/N64Recomp)

#### CyPort

**Route:** macOS → iOS / iPadOS · **Status:** Active · **Type:** Same-architecture compatibility port

Runs selected GOG releases of the existing Arm64 Mac Cyberpunk 2077 build on iPhone/iPad using a title-specific compatibility layer, without x86 translation or streaming. Does not take the Windows game.

[Source](https://github.com/Thijs2004/CyPort)

<a name="batman-arkham-city-recomp"></a>

#### BatmanArkhamCityRecomp

**Route:** Windows x86/x64 → Android ARM64 · **Status:** Active · **Type:** Static recompilation

The Windows GOTY build is statically recompiled to Android ARM64. The developer tested menus, new game, cutscenes, gameplay and saves on Retroid Pocket 5, with performance still an open issue.

[Source](https://github.com/Plastiquewind/BatmanArkhamCityRecomp)

#### goldenpad

**Route:** Nintendo 64 → iPhone, iPad; separate Apple silicon Mac alpha · **Status:** Active · **Type:** Game-specific port

Native ARM64 port of the US GoldenEye 007 with Metal. Mobile needs iOS/iPadOS 17+. The separate Mac alpha has reached gameplay and requires a source build.

[Source](https://github.com/chrissotraidis/goldenpad) · [Source](https://github.com/chrissotraidis/goldenpad/releases/tag/v0.3.0)

<a name="bloodborne-native-for-mac"></a>

#### bloodborne-mac

**Route:** PlayStation 4 → Apple silicon macOS · **Status:** Active · **Type:** Native gameplay port with optional static recompilation

Apple silicon Bloodborne port with CPU AOT and direct Metal by default; the older Vulkan → MoltenVK backend remains selectable. Upstream reports gameplay, including an M3 Pro test in Iosefka’s Clinic.

[Source](https://github.com/bloodborne-native/bloodborne-mac) · [Recompiler](https://github.com/bloodborne-native/bloodborne-recomp) · [PS4 runtime and graphics](https://github.com/bloodborne-native/bloodborne-runtime)

#### PS4Recomp

**Route:** PlayStation 4 → macOS · **Status:** Active · **Type:** Multi-game static recompilation toolkit

Experimental Apple silicon toolkit with static PS4 x86-64 → ARM64 recompilation, no runtime JIT, and direct Metal 3/4 graphics without MoltenVK. Upstream records limited tests such as the first mission of Yakuza 0 and Drake’s Fortune in The Nathan Drake Collection.

[Source](https://github.com/wie-project/PS4Recomp)

<a name="ipados-on-switch-oled"></a>

#### ios-on-switch-lmao

**Route:** iPadOS 26 / 27 → Nintendo Switch OLED only · **Status:** Active · **Type:** Bare-metal OS port

Runs iPadOS 26 and 27 directly on a Nintendo Switch OLED; no other Switch model is supported. Upstream documents touch, the built-in display and Metal, but the App Store is unavailable and no game FPS is established.

[Project source](https://github.com/brunostjohn/ios-on-switch-lmao) · [Hardware and feature support](https://github.com/brunostjohn/ios-on-switch-lmao/blob/main/docs/what-works.mdx)

<a name="halopad"></a>

#### projectreach

**Route:** Original Xbox Halo and Windows Custom Edition → iPhone, iPad, Apple silicon Macs · **Status:** Active · **Type:** Game-specific port

The original Xbox edition uses the OpenCE native source port; Windows Custom Edition 1.10 uses ahead-of-time x86-to-ARM64 translation. No MCC or Anniversary support.

[Source](https://github.com/chrissotraidis/projectreach) · [Source](https://github.com/chrissotraidis/projectreach/releases/tag/v0.3.18)

<a name="bloodborne-mac-port-rosetta-2"></a>

#### bloodborne_mac_port

**Route:** PlayStation 4 → macOS · **Status:** Active · **Type:** Rosetta-based single-game port

The original PS4 x86-64 code runs under Rosetta 2 on Apple silicon, with direct Metal graphics since 0.5.0. Earlier versions used MoltenVK. This is separate from the ARM64 AOT port.

[Source](https://github.com/Wooloomooloo2/bloodborne_mac_port)

#### rise-of-the-tomb-raider-android-aot

**Route:** Windows x86-64 → Android Arm64 · **Status:** Active · **Type:** Single-game AOT port

Compiles the PC game code to native Arm64 on the device before gameplay, with no gameplay JIT. Author gameplay screenshots on Redmi Turbo 4 Pro (Adreno 825) show Mountain Peak HUD readings of 38 and 40 FPS. Exact build, settings and frame generation state are not confirmed; these are snapshots, not a benchmark.

[Source](https://github.com/Rinto02/rise-of-the-tomb-raider-android-aot) · [Release](https://github.com/Rinto02/rise-of-the-tomb-raider-android-aot/releases/tag/v0.2.0) · [Author evidence](https://github.com/Rinto02/rise-of-the-tomb-raider-android-aot#gameplay-evidence)

<a name="red-alert-2-recomp"></a>

#### redalert2-recomp

**Route:** Windows x86/x64 → Windows, Linux, macOS · **Status:** Active · **Type:** Static recompilation

PCRecomp-based native port of Red Alert 2 and Yuri’s Revenge. Version 0.1.0 reports menus, skirmishes and both campaigns working; the project lists installers for Windows/Linux x64 and Apple silicon macOS.

[Source](https://github.com/sp00nznet/redalert2-recomp)

<a name="shadow-of-the-tomb-raider-android-aot"></a>

#### shadow-of-the-tomb-raider-android

**Route:** Windows x86-64 → Android Arm64 · **Status:** Active · **Type:** Single-game AOT port

Compiles the PC game code to native Arm64 on the device before gameplay, with no gameplay JIT. The author reports roughly 12–25 rendered FPS in pre-release CI #127 on a Redmi Turbo 4 Pro (Adreno 825), at 1560×720 Balanced/TAA using imported Turnip, with SGSR1 and frame generation active. The range excludes generated frames and is not a result for the final release.

[Source](https://github.com/Rinto02/shadow-of-the-tomb-raider-android) · [Release](https://github.com/Rinto02/shadow-of-the-tomb-raider-android/releases/tag/v1.2.0) · [Author evidence](https://github.com/Rinto02/shadow-of-the-tomb-raider-android#readme)

#### OlympusPort

**Route:** PS4 → Nintendo Switch (homebrew) · **Status:** Playable, in development (upstream) · **Type:** Single-game static recompilation

Runs God of War III Remastered on a homebrew Switch using ARM static recompilation and deko3d. The project targets the PS4 release CUSA01623 v1.02; it is separate from the Olympus iPhone project.

[Source](https://github.com/KaueSantosOFC/OlympusPort) · [Developer gameplay notes](https://github.com/KaueSantosOFC/OlympusPort/blob/1b86805dcfb0ff7d41eb990ec31681266a0678eb052818ceb31281e9601caec4/docs/switch/PENDENCIAS.md)

<a name="god-of-war-iii--daedalus-android-fork"></a>

#### gow3_android_daedalus_fork

**Route:** PS4 → Android · **Status:** Active · **Type:** Single-game AOT port

The Android/Bionic 3.0 fork for PS4 God of War III Remastered replaces the earlier FEX path with ahead-of-time Arm64 compilation. It is a single-title port.

[Source](https://github.com/erickmendes22/gow3_android_daedalus_fork)

<a name="apple-silicon-port-factory-aspf"></a>

#### apple-silicon-port-factory

**Route:** Windows x86-64 → macOS (Apple silicon) · **Status:** Active · **Type:** Experimental runtime and porting toolkit

Arm64 runtime with interpreter, block JIT and AOT paths. Alan Wake 2 has an opt-in research target; this does not establish gameplay support.

[Source](https://github.com/mweinbach/apple-silicon-port-factory)

#### agepad

**Route:** macOS (Steam, Apple silicon) → iPad · **Status:** Active · **Type:** Game-specific port

Runs the Steam macOS build of Age of Empires II: Definitive Edition locally on iPad. Developer preview; tested on one M2 iPad Pro.

[Source](https://github.com/chrissotraidis/agepad) · [Source](https://github.com/chrissotraidis/agepad/releases/tag/v0.1.4)

#### Zelda64Recomp

**Route:** The Legend of Zelda: Majora's Mask (and Ocarina of Time in progress) → Windows, Linux, and macOS · **Status:** Active · **Type:** Static recompilation port

Zelda 64: Recompiled uses N64Recomp to turn Majora's Mask into a native port with high frame rates, widescreen support, and mods through the RT64 renderer. It requires the North American ROM and a GPU with Direct3D 12, Vulkan 1.2, or Metal Argument Buffers Tier 2. Ocarina of Time support is in development.

[Source](https://github.com/Zelda64Recomp/Zelda64Recomp) · [Website](https://zelda64.dev/)

#### Touchable

**Route:** Selected Nintendo Switch 1 games → native iPhone/iPad apps, built on macOS · **Status:** Active · **Type:** Native iOS port framework

Touchable adapts specific Switch games into native iOS/iPadOS apps with Liquid Glass touch controls, virtual buttons, HD rumble through the Taptic Engine, controller support, Game Mode, and per-app language settings. Its supported list currently includes Hollow Knight: Silksong (adapted; menus, gameplay, saves, and touch controls, with cutscenes skipped) and Rhythm Heaven (in progress). It requires iOS/iPadOS 26 or later, an Apple silicon Mac with full Xcode, and your own NSP and keys. It is based on d2r-mobile and is not an emulator.

[Source](https://github.com/MZhao-ouo/Touchable)

#### recomp-kit

**Route:** Windows x86 (32-bit) → macOS (Apple silicon) / iPad · **Status:** Active · **Type:** 32-bit static recompilation toolkit

Toolkit for porting 32-bit x86 Windows games without runtime JIT. The title-specific Populous Recomp demonstrates macOS and iPad hosts; the toolkit alone does not make other games playable.

[Source](https://github.com/veritr1x/recomp-kit)

<a name="god-of-war-iii-remastered-for-macos"></a>

#### gow3-macos-arm64

**Route:** PS4 → macOS · **Status:** Active · **Type:** Single-game AOT port

PS4 God of War III Remastered on Apple silicon: ARM64 CPU AOT, no CPU JIT or Rosetta; graphics use the shadPS4-derived Vulkan backend through MoltenVK, with spatial MetalFX optional. Does not target the original PS3 edition.

[Source](https://github.com/xPXavierx/gow3-macos-arm64)

#### mina-recomp

**Route:** Mina the Hollower (macOS ARM64) → PS Vita · **Status:** Active · **Type:** static recompilation and graphics translation

Recompiles the ARM64 game executable to C and maps Metal calls to OpenGL ES via vitaGL. The author shows it running on a real PS Vita. It only targets the October 2026 Steam macOS build specified by the project. Bring your own game copy and build the port yourself.

[Source](https://github.com/HenryKun55/mina-recomp)

<a name="olympus-god-of-war-iii"></a>

#### god-of-war-3-ios

**Route:** PS4 → iPhone · **Status:** Active · **Type:** Single-game JIT port

The PS4 Remastered edition runs via FEXCore x86-64 JIT and a shadPS4-derived Vulkan renderer using MoltenVK. The author reports gameplay through the Poseidon boss fight on an iPhone 17; iPad is not verified.

[Source](https://github.com/MohinShaikh5689/god-of-war-3-ios)

#### populous-recomp

**Route:** Windows x86 (32-bit) → macOS (Apple silicon) / iPad · **Status:** Active · **Type:** Single-game static recompilation

A recomp-kit-based native build of Populous: The Beginning for macOS and iPad, with Metal rendering and touch input.

[Source](https://github.com/veritr1x/populous-recomp)

<a name="ps4-native"></a>

#### ps4-native-mac

**Route:** PlayStation 4 → Apple silicon macOS · **Status:** Active · **Type:** ARM64 static recompilation with Metal

Early PS4Recomp-derived app for Apple silicon: native ARM64 static recompilation with direct Metal 3/4. Requires M1 or newer and macOS 26+. Direct Metal 3 validations cover scoped The Last of Us Remastered gameplay, Sonic 1 / Sonic CD in Sonic Origins Plus, and early offline Bloodborne GOTY. Uncharted 4 remains in progress.

[Source](https://github.com/manjarqo/ps4-native-mac) · [Compatibility and test conditions](https://github.com/manjarqo/ps4-native-mac/blob/main/docs/performance-and-compatibility.md)

<a name="pokémon-legends-arceus-recomp"></a>

#### PLARecomp

**Route:** Switch 1 → Windows · **Status:** Active · **Type:** Static recompilation

A game-specific static recompilation of Pokémon Legends: Arceus to Windows x86-64. The project documents a playable Windows build; it does not establish Linux support.

[Source](https://github.com/artesanalintelligence/PLARecomp)

<a name="slay-the-spire-2-ios"></a>

#### sts2-ios

**Route:** PC → iOS (iPhone) · **Status:** Experimental · **Type:** Single-game NativeAOT porting toolkit

Unofficial single-game toolchain for native play on iPhone. It uses Mono.Cecil and .NET NativeAOT with Godot and adds touchscreen controls and mobile UI. The documented build needs a Mac with Xcode and your own Steam game files from the macOS build. No game files are included.

[Source](https://github.com/jhaizhou-ops/sts2-ios) · [Original game](https://store.steampowered.com/app/2868840/Slay_the_Spire_2/)

#### XenonRecomp

**Route:** Xbox 360 executables → C++ → native executables · **Status:** Active · **Type:** Static recompiler

XenonRecomp converts Xbox 360 PowerPC executables into C++ that can be compiled for modern platforms. Many VMX instructions are implemented with x86 intrinsics or SIMDe, and setjmp/longjmp are redirected to native implementations. MMIO and exceptions are not fully supported, so each game needs additional reverse engineering.

[Source](https://github.com/hedge-dev/XenonRecomp)

#### Bakugan-Battle-Brawlers-iOS-recomp

**Route:** Bakugan: Battle Brawlers (PS3) → iPhone and iPad · **Status:** Active · **Type:** static PPU/SPU recompilation and Metal renderer

Recompiles the game's PS3 PPU and SPU code for native ARM64 execution with a Metal renderer. The experimental release requires iOS or iPadOS 17+, a dump of your own European PS3 copy (BLES00758), and app signing that provides the required entitlements. It supports this game, not PS3 titles generally.

[Source](https://github.com/Mauryln/Bakugan-Battle-Brawlers-iOS-recomp) · [Release v1.0.18](https://github.com/Mauryln/Bakugan-Battle-Brawlers-iOS-recomp/releases/tag/v1.0.18)

<a name="decanter-arnavbonigala"></a>

#### decanter

**Route:** Windows x86-64 → macOS (Apple silicon) · **Status:** Active · **Type:** Static recompilation

Experimental per-game Windows x86-64 recompilation to native Arm64. On Apple M3 the author reports Yakuza 0 free roam at 75–95 FPS and UE5 title Meccha Chameleon online matches at 20–35 FPS on Epic settings. These are individual test results, not general compatibility.

[Source](https://github.com/arnavbonigala/decanter)

<a name="need-for-speed-underground-2-recompiled"></a>

#### nfsu2-recompiled

**Route:** Windows x86/x64 → Windows, Android ARM64 · **Status:** Active · **Type:** Static recompilation

The PC game is statically translated through PCRecomp. The project documents quick races on Windows and ARM64 Android; that is not a full-career test.

[Source](https://github.com/sasky828373/nfsu2-recompiled)

#### Hookshot

**Route:** The Legend of Zelda: Ocarina of Time (Nintendo Switch 2 remake) → native Windows and Linux (including SteamOS) on x86-64 · **Status:** Experimental · **Type:** Static recompilation port

Hookshot recompiles the game's ARM64 code to C on your PC, reimplements the console's system services, and translates NVN2 graphics to Vulkan. It is a single-game native port, not a general Switch 2 emulator. The upstream project reports gameplay in Kokiri Forest, sound, input, and saves on one Ryzen 5 7600X / RTX 4060 Ti PC; Hyrule Field and the rest of the game, plus AMD and Intel GPUs, remain untested. It requires your own game at update v131072 (build `e0f3ccfa`), 64-bit Windows 10/11 or x86-64 Linux with glibc 2.35+, Vulkan 1.3 with mesh shaders, at least 16 GB RAM, and about 60 GB free while building. A Windows builder and Linux AppImage workflow are available; no game data, keys, or ready-made game executable are included.

[Source](https://github.com/NotRexed/Hookshot)

#### uncharted_pc

**Route:** PS4 → Windows · **Status:** In development · **Type:** Same-architecture native port

Unofficial x86-64 Windows 10/11 port of the PS4 Nathan Drake Collection. The author lists all three games as running. It executes the original PS4 game code and translates graphics to Vulkan 1.3; bring your own copy.

[Source](https://github.com/Supermedo/uncharted_pc) · [Release v0.3.17](https://github.com/Supermedo/uncharted_pc/releases/tag/v0.3.17)

<a name="native-ios-ports"></a>

#### NativeiOSPorts

**Route:** Xbox 360 → iPhone · **Status:** Experimental · **Type:** Index of per-game PowerPC static recompilations

The author uses ReXGlue to recompile Xbox 360 PowerPC code ahead of time for native Arm64 execution on iPhone. Support varies by title; the game shelf includes three author-reported gameplay measurements confirmed against their individual READMEs.

[Project index](https://github.com/ibuhs/nativeiosports)

#### Aurora Silicon

**Route:** ARM64 Linux → Apple Silicon Macs (native boot) · **Status:** Beta · **Type:** Bare-metal OS port

Boots ARM64 Linux directly on supported Apple Silicon Macs, with an installer, kernel and graphics drivers. Hardware support varies by Mac model and software revision. The separate Windows effort is still in development and is not part of this Linux route.

[Official site](https://aurorasilicon.org/) · [Project source](https://github.com/aurora-silicon) · [Linux support](https://aurorasilicon.org/docs/linux/)

#### BOTWRecompAndroid

**Route:** The Legend of Zelda: Breath of the Wild (Switch 1.0.0/1.6.0/1.8.2/1.9.0) → Android ARM64 · **Status:** Experimental · **Type:** Static recompilation / native ARM64 execution, NVN→Vulkan

Android port of Breath of the Wild (Switch 1.0.0, 1.6.0, 1.8.2 and 1.9.0), built on the LAS Recomp engine. Not an emulator: in Recompiled Mode the game's code is recompiled to C on the phone, and the experimental Native Mode runs the original ARM64 code directly; NVN graphics are translated to Vulkan. Upstream calls it beta, tested mainly on a POCO F7 Ultra (Adreno 830, Mesa Turnip driver) where it is playable from the title screen into the world; expect bugs on untested GPUs such as Mali. Bring your own game files; none are included.

[Source](https://github.com/mamcjr/BOTWRecompAndroid)

#### TOTKDroid

**Route:** The Legend of Zelda: Tears of the Kingdom (Switch 1.4.3) → Android ARM64 · **Status:** Experimental · **Type:** Native ARM64 execution, NVN→Vulkan

Android port of Tears of the Kingdom (Switch 1.4.3), forked from BOTWRecompAndroid (formerly TOTKRecompAndroid). The game's ARM64 code runs directly on the phone CPU with the system layer replaced by a runtime, and NVN graphics are translated to Vulkan; the static-recompilation build is kept for development only and the app no longer ships a builder. Upstream calls it beta: the prologue, caves and Great Sky Island are playable, most of the map is untested. Bring your own game files; none are included.

[Source](https://github.com/mamcjr/TOTKDroid)

#### LASRecompAndroid

**Route:** The Legend of Zelda: Link's Awakening (Switch, 2019) → Android ARM64 · **Status:** Experimental · **Type:** Static recompilation, NVN→Vulkan

Android port of peiikai's LAS Recomp for Link's Awakening (Switch, 2019): static recompilation with NVN graphics translated to Vulkan, plus an experimental Native mode that skips the on-device build. Upstream calls it experimental and reports a stable 60 fps including the overworld on a POCO F7 Ultra. The author is discussing merging the Android work back into peiikai/LASRecomp upstream. Bring your own game files; none are included.

[Source](https://github.com/mamcjr/LASRecompAndroid)

## Legal and practical notes

- **No content is included.** This list does not contain ROMs, ISOs, BIOS files, console firmware, decryption keys, or game data. You must dump and use content you own, where your local law allows it.
- **Emulators are not the same as piracy.** Many emulators are legal, but distributing or downloading copyrighted games, firmware, and keys is not. The legality of dumping and format-shifting varies by jurisdiction.
- **Jailbreaking has consequences.** It can void warranties, block online services, and put accounts at risk. PS5 Linux and homebrew routes may be incompatible with PSN, and firmware updates can remove the exploit.
- **Anti-cheat and DRM are out of scope.** This list does not cover bypassing kernel anti-cheat, DRM, or account restrictions.
- **Performance is workload-specific.** A route that works for a 2D indie game may fail for a AAA title with anti-cheat, and a fast CPU does not compensate for a missing GPU feature.
- **Upstream projects change.** Status labels reflect the primary sources checked on 2026-10-24. MoltenVK is deprecated in favour of KosmicKrisp on Apple silicon, Apple plans to end full Rosetta support after macOS 27, and the Switch emulator scene has moved to community forks and Forgejo. Open an issue if a route has changed.


## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

In short:

- One project per pull request, with a primary source and a concrete guest → host route.
- Add the entry to the right category and document its supported routes once in the catalog.
- State the status and the main limitation; do not describe an experimental project as mature.
- Edit `catalog.json`, then run `node scripts/catalog.mjs` to regenerate both READMEs.
- Do not add piracy tools, ROM/firmware links, or anti-cheat bypasses.
- Run the link checker or confirm that the new links resolve.

---

Licensed under the [MIT License](LICENSE). Project names and trademarks belong to their respective owners.
