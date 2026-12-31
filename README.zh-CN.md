<!-- Generated from catalog.json. See CONTRIBUTING.md. -->
# Awesome Run Anything Anywhere

同类项目按 GitHub 星数（65%，星数越高，加分越少，不设上限）和默认分支最近提交（35%，每 90 天减半）排序。资料不足的排在后面。「活跃」表示开发动态，不代表兼容程度。

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![Link check](https://github.com/devinhurry/awesome-run-anything-anywhere/actions/workflows/links.yml/badge.svg)](https://github.com/devinhurry/awesome-run-anything-anywhere/actions/workflows/links.yml)

> 一份精心整理的项目地图：让软件运行在它原本并不支持的硬件或操作系统上。

[English](README.md) · **简体中文**

这份列表覆盖不同 CPU 架构、不同操作系统家族，以及 PC 与游戏主机之间的实用路线：API 兼容层、二进制翻译、全系统模拟、图形 API 翻译、虚拟机、浏览器沙箱、静态重编译与原生移植。

列表带有明确取舍：优先收录今天真正可用的项目，记录决定路线能否走通的限制，并把实验性项目清楚标注出来，而不是把它们包装成成品。目前收录 **91 个项目**：原有 78 个项目于 **2026-10-24** 对照一手资料核验，DroidDeck 于 **2026-10-31**、Hydroid 于 **2026-11-04**、PlayCover、vphone-aio 与 Hookshot 于 **2026-11-07**、steamac、Henge 与 wxa-runner 于 **2026-11-08**、S2Arm 于 **2026-11-09**、wasmdroid 于 **2026-12-17** 核验。 两项新收录的 mina-recomp、Bakugan: Battle Brawlers iOS Recomp 于 **2026-12-18** 对照项目资料核验。 OPPO Pad Mini macOS 于 **2026-12-21** 对照项目资料核验。

如果你关心的是最受关注的路线——Apple silicon 上的 Windows 游戏、macOS 与 iOS 上的 Android 应用、iPhone/iPad 上的 macOS、PC/Android/PS5 上的 Switch 1 游戏与 Mac/iPhone/iPad 原生移植、Switch 2《时之笛》的 PC 与 iPhone 原生移植、iOS 上的复古主机游戏、PS5 Linux 与 PS5 RetroArch，或让 GBA 到处运行——请先看 [矩阵](#guest--host-矩阵)，再按 [Guest](#按-guest-分类) 或 [Host](#按-host-分类) 浏览。

## 目录

- [范围](#范围)
- [如何阅读](#如何阅读)
- [Guest → Host 矩阵](#guest--host-矩阵)
- [按 Guest 分类](#按-guest-分类)
- [按 Host 分类](#按-host-分类)
- [技术路线](#技术路线)
  - [兼容层](#兼容层)
  - [二进制翻译与用户态模拟](#二进制翻译与用户态模拟)
  - [图形 API 翻译](#图形-api-翻译)
  - [虚拟机与全系统模拟](#虚拟机与全系统模拟)
  - [浏览器与 WebAssembly](#浏览器与-webassembly)
  - [游戏主机与电脑模拟器](#游戏主机与电脑模拟器)
  - [游戏引擎重实现](#游戏引擎重实现)
  - [静态重编译与原生移植](#静态重编译与原生移植)
- [法律与实践说明](#法律与实践说明)
- [贡献](#贡献)

## 范围

**收录**

- 在不同宿主上运行 Windows、Linux、macOS、iOS、Android、DOS、主机软件与微信小程序。
- x86、Arm、RISC-V、PowerPC 与 WebAssembly 之间的 CPU 翻译。
- 图形、音频、输入与操作系统服务的 API 翻译。
- 虚拟机、模拟器、静态重编译器，以及重建原始运行时的源码移植项目。
- 定义当前技术水平的商业与闭源工具。
- 具有历史意义或仍然不可替代的实验性、已停止项目。

**不收录**

- 普通应用容器、远程桌面与云串流服务。
- 商店、启动器与兼容性评分数据库。
- 去除 DRM、绕过反作弊与盗版工具。
- 仅分发游戏、固件、BIOS 或密钥的项目。

## 如何阅读

每个条目给出 Guest（被运行对象）、Host（宿主）、实现机制与主要限制。

| 标签 | 含义 |
| --- | --- |
| **成熟** | 在所述路线上被广泛使用且稳定；具体应用仍可能有兼容性差异。 |
| **活跃** | 仍在维护和改进，但兼容性或平台支持并不均衡。 |
| **实验性** | 早期阶段，支持的游戏或功能有限，预期会出错。 |
| **遗留** | 已停止、已弃用或被取代；仍可用于 Preservation 或对照。 |
| **专有** | 闭源或商业软件，可能提供试用版。 |

路线写作 **Guest → Host**。一条路线可以组合多个工具；例如 *Windows 应用 → Arm Linux* 通常意味着 Wine 加 FEX 或 Box64。矩阵列出最短的知名组合，而不是所有可能的堆栈。

## Guest → Host 矩阵

[完整路线矩阵及反向索引](MATRIX.zh-CN.md)。下方速查表保留典型组合和特定机型说明。

### 桌面、移动与浏览器宿主

出现项目名表示存在实用路线。*斜体* 表示实验性或受限路线。`—` 表示本列表中没有成熟路线。

| Guest | Windows | Linux | SteamOS | macOS | iOS / iPadOS | Android | 浏览器 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Windows x86/x64 | 原生；Arm 上由 Prism 模拟 | Wine、Proton、CrossOver | Proton、Wine | CrossOver、Wine + Rosetta、GPTK、Parallels、VMware、UTM、steamac | — | Winlator、Boxedwine、DroidDeck | v86、CheerpX、JSLinux（旧版 Windows） |
| Linux x86/x64 | WSL2、VirtualBox | 原生 | 原生 | UTM、Lima、VirtualBox、steamac（游戏经 FEX） | iSH、UTM SE | DroidDeck | v86、JSLinux、CheerpX |
| Linux arm64 | WSL2 | 原生 | — | UTM、Lima、VirtualBox、steamac（SteamOS） | UTM SE、LinPad | DroidDeck | — |
| SteamOS | *VirtualBox、QEMU* | *QEMU/KVM* | 原生 | steamac（ARM64）、*UTM、QEMU* | — | *SteamOSforAlioth* | — |
| macOS 应用 | — | Darling | — | 原生；Intel 应用经 Rosetta 2 | *Henge（完整 macOS Guest）* | — | — |
| iOS 应用（早期） | touchHLE | touchHLE | — | touchHLE | 原生（仅旧应用） | touchHLE | — |
| iOS 应用（现代） | — | — | — | PlayCover（Apple silicon） | 原生 | — | — |
| iOS 系统（虚拟 iPhone） | — | — | — | *vphone-aio（Apple silicon）* | — | — | — |
| Android 应用 | — | Waydroid、redroid | *Waydroid（Distrobox）* | Mac.apk、UTM（Android 虚拟机） | Husk | 原生 | *wasmdroid* |
| 微信小程序 | — | — | — | — | — | — | [已下线](#wxa-runner) |
| DOS、Windows 3.x–9x | DOSBox-X | DOSBox-X | DOSBox-X | DOSBox-X | — | — | v86、JSLinux |
| GB / GBC / GBA | mGBA、RetroArch | mGBA、RetroArch | mGBA、RetroArch | mGBA、RetroArch | RetroArch、Delta | mGBA、RetroArch | — |
| Nintendo DS | melonDS、RetroArch | melonDS、RetroArch | melonDS、RetroArch | melonDS、RetroArch | RetroArch、Delta | melonDS、RetroArch | — |
| Nintendo 3DS | Azahar | Azahar | Azahar | Azahar | — | Azahar | — |
| Nintendo 64 | RetroArch；Zelda64Recomp | RetroArch；Zelda64Recomp | RetroArch；Zelda64Recomp | RetroArch；Zelda64Recomp | RetroArch、Delta | RetroArch | — |
| GameCube / Wii | Dolphin | Dolphin | Dolphin | Dolphin | — | Dolphin | — |
| Wii U | Cemu | Cemu | Cemu | *Cemu* | — | — | — |
| Switch 1 | Ryujinx、Eden、*SavageWindRecomp（BOTW）* | Ryujinx、Eden、*SavageWindRecomp（BOTW）* | Ryujinx、Eden | Ryujinx、Eden、nxnative、NX2Apple、MacNativeGames、*S2Arm* | *nxnative、NX2Apple、S2Arm、Touchable、MacNativeGames* | Eden | — |
| Switch 2 | *Hookshot（时之笛）* | *Hookshot（时之笛）* | *Hookshot（时之笛）* | nxnative、NX2Apple、*MacNativeGames（部分作品，实验性）* | *S2Arm（时之笛、咚奇刚 蕉力全开，iPhone）*、*NX2Apple（部分 iPhone/iPad 实测）* | — | — |
| PS1 / PS2 | DuckStation、PCSX2、RetroArch | DuckStation、PCSX2、RetroArch | DuckStation、PCSX2、RetroArch | DuckStation、PCSX2、RetroArch | RetroArch（PS1） | NetherSX2、RetroArch（PS1） | — |
| PS3 | RPCS3 | RPCS3 | RPCS3 | RPCS3 | *Bakugan Recomp（仅单作）* | — | — |
| PS4 | shadPS4 | shadPS4 | shadPS4 | shadPS4 | *Husk（实验性）* | — | — |
| PS5 | *KytyPS5、SharpEmu* | *KytyPS5、SharpEmu* | *KytyPS5、SharpEmu* | *KytyPS5、SharpEmu* | — | — | — |
| PlayStation Vita | Vita3K | Vita3K | Vita3K | Vita3K | — | Vita3K | — |
| Sega Dreamcast | Flycast | Flycast | Flycast | Flycast | — | Flycast | — |
| Xbox / Xbox 360 | xemu、Xenia；重编译移植 | xemu、Xenia；重编译移植 | xemu、Xenia；重编译移植 | xemu；重编译移植 | — | — | — |
| WebAssembly | Wasmtime | Wasmtime | Wasmtime | Wasmtime | — | — | 原生 |

### 设备专用裸机宿主

| Guest | 设备 | 路线 |
| --- | --- | --- |
| macOS 27.3 | OPPO Pad Mini (OPD2515) | *[OPPO Pad Mini macOS](#oppo-pad-mini-macos)* |

### 主机宿主

这些路线需要自制系统、破解，或两者兼有；平台厂商不支持它们。

| Guest | Switch 1（自制系统） | PS5（已破解）  | PS Vita（自制软件） |
| --- | --- | --- | --- |
| macOS ARM64 游戏 | — | — | *mina-recomp（仅《Mina the Hollower》）* |
| GBA / GBC / GB | mGBA、RetroArch | PS5 RetroArch（mGBA 核心） | — |
| Nintendo DS | RetroArch（取决于核心） | — | — |
| Nintendo 3DS | — | — | — |
| Nintendo 64 | RetroArch（取决于核心） | — | — |
| Sega Dreamcast | Flycast | — | — |
| Switch 1 | 原生 | *ProsperoEden* | — |
| PS1 / PS2 | RetroArch（PS1） | PS5 RetroArch（LRPS2） | — |
| PlayStation Vita | — | — | — |
| PSP | RetroArch（取决于核心） | RetroArch（取决于核心） | — |
| Linux | Switchroot L4T Linux、Lakka | ps5-linux | — |
| Windows | *通过 Switchroot Linux 使用 Box64 + Wine* | *通过 ps5-linux 使用 Steam/Proton* | — |
| Android | Switchroot Android | *Hydroid（arm64 游戏）* | — |

## 按 Guest 分类

从你想运行的软件出发。每个宿主后面列出提供该路线的项目；下方的[技术路线](#技术路线)包含完整条目。

| Guest | 宿主与对应项目 |
| --- | --- |
| Windows x86/x64 | **Windows：** 原生；Arm 上使用 [Windows on Arm 模拟](#windows-on-arm-x86x64-模拟)、[redalert2-recomp](#red-alert-2-recomp)、[nfsu2-recompiled](#need-for-speed-underground-2-recompiled)<br>**Linux：** [wine](#wine)、[Proton](#proton)、[CrossOver](#crossover)、[hangover](#hangover)、[FEX](#fex)、[box64](#box64)、[redalert2-recomp](#red-alert-2-recomp)<br>**macOS：** [CrossOver](#crossover)、[wine](#wine)、[Game Porting Toolkit](#game-porting-toolkit)、[Rosetta 2](#rosetta-2)、[Parallels Desktop](#parallels-desktop)、[VMware Fusion](#vmware-fusion)、[UTM](#utm)、[steamac](#steamac)（Proton + FEX）、[redalert2-recomp](#red-alert-2-recomp)<br>**Android：** [winlator](#winlator)、[Boxedwine](#boxedwine)、[DroidDeck](#droiddeck)；*[rise-of-the-tomb-raider-android-aot](#rise-of-the-tomb-raider-android-aot)（单作）*；*[shadow-of-the-tomb-raider-android](#shadow-of-the-tomb-raider-android-aot)（单作）*、[nfsu2-recompiled](#need-for-speed-underground-2-recompiled)、[BatmanArkhamCityRecomp](#batman-arkham-city-recomp)<br>**浏览器：** [v86](#v86)、[cheerpx-meta](#cheerpx)、[JSLinux](#jslinux)<br>**SteamOS：** [Proton](#proton)、[wine](#wine)<br>**iOS / iPadOS：** [Madeira](#madeira)、[iDeck](#ideck)、[BCD Games](#bcd-games)、[playport](#playport)、[Porthole](#porthole)；*[WineGlass](#wineglass)（范围有限）*、[Madeira](#madeira)、[BCD Games](#bcd-games)、[Porthole](#porthole)；*[recomp-kit](#recomp-kit)（范围有限）*；*[populous-recomp](#populous-recomp)（范围有限）*、[projectreach](#halopad)<br>**macOS (Apple 芯片)：** [Whisky](#whisky)、[krun-gaming](#krun-gaming)、[decanter](#decanter-arnavbonigala)、[apple-silicon-port-factory](#apple-silicon-port-factory-aspf)、[recomp-kit](#recomp-kit)、[populous-recomp](#populous-recomp)、[projectreach](#halopad) |
| Linux x86/x64 | **Windows：** [WSL](#wsl)、[VirtualBox](#virtualbox)<br>**macOS：** [UTM](#utm)、[lima](#lima)、[VirtualBox](#virtualbox)、[qemu](#qemu)、[steamac](#steamac)（游戏经 FEX）<br>**iOS / iPadOS：** [ish](#ish)、[UTM](#utm)<br>**Android：** [DroidDeck](#droiddeck)<br>**浏览器：** [v86](#v86)、[JSLinux](#jslinux)、[cheerpx-meta](#cheerpx)<br>**Switch：** [Lakka](#lakka)<br>**PS5：** [ps5-linux-loader](#ps5-linux)<br>**SteamOS：** 原生<br>**macOS (Apple 芯片)：** [Apple Virtualization (Linux)](#apple-virtualization-linux)：Arm Linux 客机中的 x86-64 用户程序，未声明支持 32 位程序。 |
| Linux arm64 | **Windows：** [WSL](#wsl)<br>**macOS：** [UTM](#utm)、[lima](#lima)、[VirtualBox](#virtualbox)、[steamac](#steamac)（SteamOS）<br>**iOS / iPadOS：** [UTM](#utm)、*[LinPad](#linpad-os)（仅 iPadOS，预发布）*<br>**Android：** [DroidDeck](#droiddeck)<br>**Switch：** [Lakka](#lakka)<br>**PS5：** [ps5-linux-loader](#ps5-linux)<br>**SteamOS：** —<br>**macOS (Apple 芯片)：** [Apple Virtualization (Linux)](#apple-virtualization-linux)<br>**Apple 芯片 Mac：** [Aurora Silicon](#aurora-silicon)（原生启动；测试版） |
| SteamOS | **Windows：** *[VirtualBox](#virtualbox)、[qemu](#qemu)*<br>**Linux：** *[qemu](#qemu)*<br>**SteamOS：** 原生<br>**macOS：** [steamac](#steamac)（ARM64）、*[UTM](#utm)、[qemu](#qemu)*<br>**Android（alioth）：** *[SteamOSforAlioth](#steamosforalioth)* |
| macOS | **macOS：** 原生；Intel 应用经 [Rosetta 2](#rosetta-2)<br>**Linux：** [darling](#darling)<br>**iOS / iPadOS：** *[Henge](#henge)（完整 macOS Guest）*；*[CyPort](#cyport)（范围有限）*、[agepad](#agepad)<br>**SteamOS：** —<br>**PS Vita（自制软件，仅单作）：** *[mina-recomp](#mina-recomp)*<br>**OPPO Pad Mini (OPD2515)：** *[OPPO-Pad-Mini-macOS-Release](#oppo-pad-mini-macos)*<br>**Linux on Arm64：** [xnulinux](#xnulinux)（仅 ARM64 宿主；macOS 用户空间） |
| PC | **iOS / iPadOS：** [sts2-ios](#杀戮尖塔-2-ios) |
| iOS 应用（早期） | **Windows：** [touchHLE](#touchhle)<br>**macOS：** [touchHLE](#touchhle)<br>**Android：** [touchHLE](#touchhle)<br>**Linux：** [touchHLE](#touchhle)<br>**iOS / iPadOS：** 原生（仅旧应用）<br>**SteamOS：** — |
| iOS 应用（现代） | **macOS（Apple silicon）：** [PlayCover](#playcover)<br>**iOS / iPadOS：** 原生 |
| iOS 系统（虚拟 iPhone） | **macOS（Apple silicon）：** *[vphone-aio](#vphone-aio)* |
| Android | **Linux：** [waydroid](#waydroid)、[redroid-doc](#redroid)、[libhybris](#libhybris)、*[apksim](#apksim)（Docker 无界面 UI 测试）*<br>**macOS：** [Mac.apk](#macapk)、[UTM](#utm)、*[apksim](#apksim)（Apple 芯片）*<br>**iOS / iPadOS：** [Husk](#husk)<br>**Switch：** Switchroot Android（无独立条目）<br>**PS5：** *[Hydroid](#hydroid)（arm64 游戏）*<br>**SteamOS：** *[waydroid](#waydroid)（通过 Distrobox）*<br>**浏览器：** *[wasmdroid](#wasmdroid)* |
| 微信小程序 | 无当前可用路线；[wxa-runner](#wxa-runner) 已下线。 |
| DOS / Windows 3.x–9x | **Windows：** [dosbox-x](#dosbox-x)<br>**Linux：** [dosbox-x](#dosbox-x)<br>**macOS：** [dosbox-x](#dosbox-x)<br>**浏览器：** [v86](#v86)、[JSLinux](#jslinux)<br>**SteamOS：** [dosbox-x](#dosbox-x)<br>**iOS / iPadOS：** *[UTM SE](#utm)（DOS 整机模拟）*；[RetroArch](#retroarch)、[Provenance](#provenance)（仅 DOS） |
| GB / GBC / GBA | **Windows：** [mgba](#mgba)、[RetroArch](#retroarch)<br>**Linux：** [mgba](#mgba)、[RetroArch](#retroarch)<br>**macOS：** [mgba](#mgba)、[RetroArch](#retroarch)<br>**Android：** [mgba](#mgba)、[RetroArch](#retroarch)<br>**iOS / iPadOS：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**Switch：** [mgba](#mgba)、[RetroArch](#retroarch)<br>**PS5：** [PS5_RetroArch](#ps5-retroarch)<br>**SteamOS：** [mgba](#mgba)、[RetroArch](#retroarch) |
| Nintendo DS | **Windows：** [melonDS](#melonds)、[RetroArch](#retroarch)<br>**Linux：** [melonDS](#melonds)、[RetroArch](#retroarch)<br>**macOS：** [melonDS](#melonds)、[RetroArch](#retroarch)<br>**Android：** [melonDS](#melonds)、[RetroArch](#retroarch)<br>**iOS / iPadOS：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**Switch：** [RetroArch](#retroarch)<br>**SteamOS：** [melonDS](#melonds)、[RetroArch](#retroarch) |
| Nintendo 3DS | **Windows：** [azahar](#azahar)<br>**Linux：** [azahar](#azahar)<br>**macOS：** [azahar](#azahar)<br>**Android：** [azahar](#azahar)<br>**SteamOS：** [azahar](#azahar)<br>**iOS / iPadOS：** [Folium](#folium)；[Provenance](#provenance)（已列出 3DS 核心，受构建和机型限制） |
| Nintendo 64 | **Windows：** [RetroArch](#retroarch)、[N64Recomp](#n64recomp)、[Zelda64Recomp](#zelda64recomp)（原生移植）<br>**Linux：** [RetroArch](#retroarch)、[N64Recomp](#n64recomp)、[Zelda64Recomp](#zelda64recomp)（原生移植）<br>**macOS：** [RetroArch](#retroarch)、[N64Recomp](#n64recomp)、[Zelda64Recomp](#zelda64recomp)（原生移植）<br>**Android：** [RetroArch](#retroarch)<br>**iOS / iPadOS：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[goldenpad](#goldenpad)<br>**Switch：** [RetroArch](#retroarch)<br>**SteamOS：** [RetroArch](#retroarch)、[Zelda64Recomp](#zelda64recomp)<br>**macOS (Apple 芯片)：** [goldenpad](#goldenpad) |
| GameCube / Wii | **Windows：** [dolphin](#dolphin)<br>**Linux：** [dolphin](#dolphin)<br>**macOS：** [dolphin](#dolphin)<br>**Android：** [dolphin](#dolphin)<br>**SteamOS：** [dolphin](#dolphin)<br>**iOS / iPadOS：** *[dolphin-ios](#dolphinios)（依赖 JIT 的测试版）* |
| Wii U | **Windows：** [Cemu](#cemu)<br>**Linux：** [Cemu](#cemu)<br>**macOS：** [Cemu](#cemu)（实验性）<br>**SteamOS：** [Cemu](#cemu) |
| Switch 1 | **Windows：** [Ryujinx](#ryujinx)、[Eden](#eden)、[SavageWindRecomp](#savagewindrecomp)、[totk-pc-recomp](#totk-pc-recomp)、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp)、[xc3-recomp](#xenoblade-chronicles-3-recomp)、[PLARecomp](#pokémon-legends-arceus-recomp)<br>**Linux：** [Ryujinx](#ryujinx)、[Eden](#eden)、[SavageWindRecomp](#savagewindrecomp)、[totk-pc-recomp](#totk-pc-recomp)、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**macOS：** [Ryujinx](#ryujinx)、[Eden](#eden)、[nxnative](#nxnative)、[NX2Apple](#nx2apple)、[MacNativeGames](#macnativegames)、*[S2Arm](#s2arm)*、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**Android：** [Eden](#eden)、[BOTWRecompAndroid](#botwrecompandroid)、[TOTKDroid](#totkdroid)、[LASRecompAndroid](#lasrecompandroid)<br>**iOS / iPadOS：** [nxnative](#nxnative)、[NX2Apple](#nx2apple)、[Touchable](#touchable)、[MacNativeGames](#macnativegames)、*[S2Arm](#s2arm)*<br>**PS5：** [ProsperoEden](#prosperoeden)<br>**SteamOS：** [Ryujinx](#ryujinx)、[Eden](#eden)、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp) |
| Switch 2 | **Windows：** [Hookshot](#hookshot)、[OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**Linux：** [Hookshot](#hookshot)、[OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**SteamOS：** [Hookshot](#hookshot)、[OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**iOS / iPadOS：** *[S2Arm](#s2arm)（时之笛、咚奇刚 蕉力全开）*、*[NX2Apple](#nx2apple)（部分作品）*<br>**macOS：** [nxnative](#nxnative)、[NX2Apple](#nx2apple)、*[MacNativeGames](#macnativegames)（部分作品，实验性）* |
| PS1 / PS2 | **Windows：** [duckstation](#duckstation)、[pcsx2](#pcsx2)、[RetroArch](#retroarch)<br>**Linux：** [duckstation](#duckstation)、[pcsx2](#pcsx2)、[RetroArch](#retroarch)<br>**macOS：** [duckstation](#duckstation)、[pcsx2](#pcsx2)、[RetroArch](#retroarch)<br>**Switch：** *[RetroArch](#retroarch)（PS1）*<br>**Android：** [NetherSX2-classic](#nethersx2-classic)、[RetroArch](#retroarch)（PS1）<br>**PS5：** [PS5_RetroArch](#ps5-retroarch)<br>**SteamOS：** [duckstation](#duckstation)、[pcsx2](#pcsx2)、[RetroArch](#retroarch)<br>**iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)、[Folium](#folium)（仅 PS1）；*[Play-](#play)（PS2，依赖 JIT，非 App Store 发行）* |
| PS3 | **Windows：** [rpcs3](#rpcs3)<br>**Linux：** [rpcs3](#rpcs3)<br>**macOS：** [rpcs3](#rpcs3)<br>**iOS / iPadOS：** *[Bakugan Recomp](#bakugan-battle-brawlers-ios-recomp)*<br>**SteamOS：** [rpcs3](#rpcs3)<br>**FreeBSD：** [rpcs3](#rpcs3) |
| PS4 | **Windows：** [shadPS4](#shadps4)、[GR2port](#gravity-rush-2-native-port)、[driveclub-recomp](#driveclub-native-port)、[SpartanPort](#spartanport)、[GOW3rehooked](#gow3rehooked)、[uncharted_pc](#uncharted_pc)<br>**Linux：** [shadPS4](#shadps4)、[GR2port](#gravity-rush-2-native-port)、[driveclub-recomp](#driveclub-native-port)、[SpartanPort](#spartanport)、[GOW3rehooked](#gow3rehooked)<br>**macOS：** [shadPS4](#shadps4)、[bloodborne-mac](#bloodborne-native-for-mac)、[PS4Recomp](#ps4recomp)、[ps4-native-mac](#ps4-native)、[GR2port](#gravity-rush-2-native-port)、[driveclub-recomp](#driveclub-native-port)、[gow3-macos-arm64](#god-of-war-iii-remastered-for-macos)、[bloodborne_mac_port](#bloodborne-mac-port-rosetta-2)<br>**iOS / iPadOS：** *[Husk](#husk)*、[god-of-war-3-ios](#olympus-god-of-war-iii)<br>**SteamOS：** [shadPS4](#shadps4)<br>**Android：** [GR2port](#gravity-rush-2-native-port)、[gow3_android_daedalus_fork](#god-of-war-iii--daedalus-android-fork)、[Bloodborne-Android](#bloodborne-android)<br>**Switch 1（自制系统）：** [OlympusPort](#olympusport) |
| PS5 | **Windows：** [KytyPS5](#kytyps5)、[sharpemu](#sharpemu)<br>**Linux：** [KytyPS5](#kytyps5)、[sharpemu](#sharpemu)<br>**macOS：** [KytyPS5](#kytyps5)、*[sharpemu-mac](#sharpemu-mac)*<br>**SteamOS：** *[KytyPS5](#kytyps5)、[sharpemu](#sharpemu)* |
| PlayStation Vita | **Windows：** [Vita3K](#vita3k)<br>**Linux：** [Vita3K](#vita3k)<br>**macOS：** [Vita3K](#vita3k)<br>**Android：** [Vita3K](#vita3k)<br>**SteamOS：** [Vita3K](#vita3k) |
| Sega Dreamcast | **Windows：** [flycast](#flycast)<br>**Linux：** [flycast](#flycast)<br>**macOS：** [flycast](#flycast)<br>**Android：** [flycast](#flycast)<br>**Switch：** [flycast](#flycast)<br>**Xbox：** [flycast](#flycast)<br>**SteamOS：** [flycast](#flycast)<br>**iOS / iPadOS：** [Provenance](#provenance)；*[iFly](#ifly)（基于 Flycast 的 iOS 测试版）* |
| Xbox / Xbox 360 | **Windows：** [xemu](#xemu)、[xenia](#xenia)、[XenonRecomp](#xenonrecomp)、[UnleashedRecomp](#unleashedrecomp)（原生移植）<br>**Linux：** [xemu](#xemu)、[xenia](#xenia)、[XenonRecomp](#xenonrecomp)、[UnleashedRecomp](#unleashedrecomp)（原生移植）<br>**macOS：** [xemu](#xemu)<br>**SteamOS：** [xemu](#xemu)、[xenia](#xenia)、[XenonRecomp](#xenonrecomp)、[UnleashedRecomp](#unleashedrecomp) |
| Xbox 360 | **iOS / iPadOS：** *[NativeiOSPorts](#native-ios-ports)（部分作品）* |
| WebAssembly | **Windows：** [wasmtime](#wasmtime)<br>**Linux：** [wasmtime](#wasmtime)<br>**macOS：** [wasmtime](#wasmtime)<br>**浏览器：** 原生<br>**SteamOS：** [wasmtime](#wasmtime) |
| NES / 红白机 | **iOS / iPadOS：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**macOS：** [OpenEmu](#openemu) |
| SNES / 超级任天堂 | **iOS / iPadOS：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**macOS：** [OpenEmu](#openemu) |
| Virtual Boy | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| Pokémon mini | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance) |
| 世嘉 Master System / Game Gear | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| 世嘉 Genesis / Mega Drive | **iOS / iPadOS：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**macOS：** [OpenEmu](#openemu) |
| 世嘉 CD / 32X | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| 世嘉土星 | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| 世嘉 SG-1000 | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance) |
| PSP | **iOS / iPadOS：** [ppsspp](#ppsspp)、[RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| 街机 | **iOS / iPadOS：** [MAME4iOS](#mame4ios)（MAME）；[RetroArch](#retroarch)（已收录的街机核心） |
| 世嘉 NAOMI / Atomiswave | **iOS / iPadOS：** *[iFly](#ifly)（测试版）* |
| Atari 2600 / 5200 / 7800 | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| Atari Jaguar | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance) |
| Atari Lynx | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| Atari 8 位电脑 | **iOS / iPadOS：** [Provenance](#provenance) |
| Neo Geo / Neo Geo CD | **iOS / iPadOS：** [RetroArch](#retroarch)；[Provenance](#provenance)（Neo Geo，不含 CD） |
| Neo Geo Pocket / Color | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu)：上游明确列出 Neo Geo Pocket。 |
| WonderSwan / Color | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)、[Folium](#folium)<br>**macOS：** [OpenEmu](#openemu)：上游明确列出 WonderSwan。 |
| ColecoVision | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)、[Folium](#folium)<br>**macOS：** [OpenEmu](#openemu) |
| Intellivision | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| Vectrex | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| PC Engine / TurboGrafx | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)（含所列 CD / SuperGrafx 核心） |
| PC-FX | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**macOS：** [OpenEmu](#openemu) |
| NEC PC-98 | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance) |
| MSX | **iOS / iPadOS：** [RetroArch](#retroarch) |
| Amiga | **iOS / iPadOS：** [RetroArch](#retroarch) |
| Commodore 64 等 8 位电脑 | **iOS / iPadOS：** [RetroArch](#retroarch) |
| ZX Spectrum | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance) |
| Sharp X68000 | **iOS / iPadOS：** [RetroArch](#retroarch) |
| Panasonic 3DO | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance) |
| Philips CD-i | **iOS / iPadOS：** [Provenance](#provenance) |
| Magnavox Odyssey² | **iOS / iPadOS：** [Provenance](#provenance) |
| BBC Micro | **iOS / iPadOS：** [RetroArch](#retroarch) |
| Amstrad CPC / GX4000 | **iOS / iPadOS：** [RetroArch](#retroarch) |
| Enterprise 128 | **iOS / iPadOS：** [Provenance](#provenance) |
| Watara Supervision | **iOS / iPadOS：** [RetroArch](#retroarch)、[Provenance](#provenance) |
| Fairchild Channel F | **iOS / iPadOS：** [RetroArch](#retroarch) |
| Palm OS | **iOS / iPadOS：** [RetroArch](#retroarch) |
| 经典冒险游戏引擎 | **iOS / iPadOS：** [scummvm](#scummvm)；[RetroArch](#retroarch)（ScummVM 核心；仅支持列表中的游戏） |
| Famicom Disk System | **macOS：** [OpenEmu](#openemu) |
| SG-1000 | **macOS：** [OpenEmu](#openemu) |
| Odyssey² / Videopac+ | **macOS：** [OpenEmu](#openemu) |
| Xbox | **iOS / iPadOS：** [projectreach](#halopad)<br>**macOS (Apple 芯片)：** [projectreach](#halopad) |
| iOS | **Android：** [iDroid](#idroid)（仅 ARM64） |
| iPadOS | **Android：** [iDroid](#idroid)（仅 ARM64）<br>**Switch OLED：** [ios-on-switch-lmao](#ipados-on-switch-oled)（仅 OLED 机型） |

## 按 Host 分类

[按目标平台查看全部明确路线](MATRIX.zh-CN.md#按目标平台)。以下补充索引保留原资料中的设备分类与限制。

从你手头的机器出发。每个 Guest 后面列出提供该路线的项目；下方的[技术路线](#技术路线)包含完整条目。

| 宿主 | Guest 与对应项目 |
| --- | --- |
| Windows | **Windows：** 原生、[redalert2-recomp](#red-alert-2-recomp)、[nfsu2-recompiled](#need-for-speed-underground-2-recompiled)<br>**Linux：** [WSL](#wsl)、[VirtualBox](#virtualbox)<br>**DOS：** [dosbox-x](#dosbox-x)<br>**经典主机：** [RetroArch](#retroarch)、[dolphin](#dolphin)、[duckstation](#duckstation)、[pcsx2](#pcsx2)、[rpcs3](#rpcs3)、[shadPS4](#shadps4)、[mgba](#mgba)、[melonDS](#melonds)、[azahar](#azahar)、[ppsspp](#ppsspp)、[Vita3K](#vita3k)、[flycast](#flycast)、[Cemu](#cemu)<br>**Switch：** [Ryujinx](#ryujinx)、[Eden](#eden)、*[SavageWindRecomp](#savagewindrecomp)（BOTW）*、[totk-pc-recomp](#totk-pc-recomp)、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp)、[xc3-recomp](#xenoblade-chronicles-3-recomp)、[PLARecomp](#pokémon-legends-arceus-recomp)<br>**Switch 2：** *[Hookshot](#hookshot)（时之笛）*、[OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**PS5：** [KytyPS5](#kytyps5)、[sharpemu](#sharpemu)<br>**Xbox / 360：** [xemu](#xemu)、[xenia](#xenia)、[XenonRecomp](#xenonrecomp)、[UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly：** [wasmtime](#wasmtime)<br>**PS4：** [GR2port](#gravity-rush-2-native-port)、[driveclub-recomp](#driveclub-native-port) |
| Windows on Arm | **Windows x86/x64：** [Windows on Arm 模拟](#windows-on-arm-x86x64-模拟)<br>**Linux：** [WSL](#wsl)<br>**Arm Guest：** [VirtualBox](#virtualbox) |
| Linux | **Windows：** [wine](#wine)、[Proton](#proton)、[FEX](#fex)、[box64](#box64)、[hangover](#hangover)、[redalert2-recomp](#red-alert-2-recomp)<br>**Linux：** 原生<br>**Android：** [waydroid](#waydroid)、[redroid-doc](#redroid)<br>**DOS：** [dosbox-x](#dosbox-x)<br>**经典主机：** [RetroArch](#retroarch)、[dolphin](#dolphin)、[duckstation](#duckstation)、[pcsx2](#pcsx2)、[rpcs3](#rpcs3)、[shadPS4](#shadps4)、[mgba](#mgba)、[melonDS](#melonds)、[azahar](#azahar)、[ppsspp](#ppsspp)、[Vita3K](#vita3k)、[flycast](#flycast)、[Cemu](#cemu)<br>**Switch：** [Ryujinx](#ryujinx)、[Eden](#eden)、*[SavageWindRecomp](#savagewindrecomp)（BOTW）*、[totk-pc-recomp](#totk-pc-recomp)、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**Switch 2：** *[Hookshot](#hookshot)（时之笛）*、[OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**PS5：** [KytyPS5](#kytyps5)、[sharpemu](#sharpemu)<br>**Xbox / 360：** [xemu](#xemu)、[xenia](#xenia)、[XenonRecomp](#xenonrecomp)、[UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly：** [wasmtime](#wasmtime)<br>**PS4：** [GR2port](#gravity-rush-2-native-port)、[driveclub-recomp](#driveclub-native-port) |
| Linux on Arm64 | **Windows：** [FEX](#fex)、[box64](#box64)、[box86](#box86)、[hangover](#hangover)<br>**Linux：** 原生<br>**Android：** [waydroid](#waydroid)、[redroid-doc](#redroid)<br>**DOS：** [dosbox-x](#dosbox-x)<br>**经典主机：** [RetroArch](#retroarch)、[dolphin](#dolphin)、[duckstation](#duckstation)、[pcsx2](#pcsx2)、[rpcs3](#rpcs3)、[shadPS4](#shadps4)、[mgba](#mgba)、[melonDS](#melonds)、[ppsspp](#ppsspp)<br>**Switch：** [Ryujinx](#ryujinx)、[Eden](#eden)<br>**PS4：** [GR2port](#gravity-rush-2-native-port)<br>**macOS：** [xnulinux](#xnulinux)（仅 ARM64 宿主；macOS 用户空间） |
| SteamOS | **Linux：** 原生<br>**Windows：** [Proton](#proton)、[wine](#wine)<br>**Android：** *[waydroid](#waydroid)（通过 Distrobox）*<br>**DOS：** [dosbox-x](#dosbox-x)<br>**经典主机：** [RetroArch](#retroarch)、[dolphin](#dolphin)、[duckstation](#duckstation)、[pcsx2](#pcsx2)、[rpcs3](#rpcs3)、[shadPS4](#shadps4)、[mgba](#mgba)、[melonDS](#melonds)、[azahar](#azahar)、[ppsspp](#ppsspp)、[Vita3K](#vita3k)、[flycast](#flycast)、[Cemu](#cemu)<br>**Switch：** [Ryujinx](#ryujinx)、[Eden](#eden)、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**Switch 2：** *[Hookshot](#hookshot)（时之笛）*、[OrbitalsPCRecomp](#liftoff--orbitals-pc-recomp)<br>**PS5：** [KytyPS5](#kytyps5)、[sharpemu](#sharpemu)<br>**Xbox / 360：** [xemu](#xemu)、[xenia](#xenia)、[XenonRecomp](#xenonrecomp)、[UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly：** [wasmtime](#wasmtime) |
| macOS | **Windows：** [CrossOver](#crossover)、[Game Porting Toolkit](#game-porting-toolkit)、[wine](#wine)、[Parallels Desktop](#parallels-desktop)、[VMware Fusion](#vmware-fusion)、[UTM](#utm)、[steamac](#steamac)（Proton + FEX）、[redalert2-recomp](#red-alert-2-recomp)<br>**macOS：** 原生；Intel 应用经 [Rosetta 2](#rosetta-2)<br>**Linux：** [UTM](#utm)、[lima](#lima)、[VirtualBox](#virtualbox)、[qemu](#qemu)、[steamac](#steamac)（x86 游戏经 FEX）<br>**SteamOS：** [steamac](#steamac)（ARM64）<br>**iOS 应用：** [touchHLE](#touchhle)（早期应用）、[PlayCover](#playcover)（Apple silicon）<br>**iOS 系统：** *[vphone-aio](#vphone-aio)*（Apple silicon）<br>**Android：** [Mac.apk](#macapk)、[UTM](#utm)<br>**DOS：** [dosbox-x](#dosbox-x)<br>**经典主机：** [RetroArch](#retroarch)、[dolphin](#dolphin)、[duckstation](#duckstation)、[pcsx2](#pcsx2)、[rpcs3](#rpcs3)、[shadPS4](#shadps4)、[mgba](#mgba)、[melonDS](#melonds)、[azahar](#azahar)、[ppsspp](#ppsspp)、[Vita3K](#vita3k)、[flycast](#flycast)、[Cemu](#cemu)<br>**Switch：** [Ryujinx](#ryujinx)、[Eden](#eden)、[nxnative](#nxnative)、[NX2Apple](#nx2apple)、[MacNativeGames](#macnativegames)、*[S2Arm](#s2arm)*、[super-odyssey-pc-recomp](#super-odyssey-pc-recomp)<br>**PS5：** [KytyPS5](#kytyps5)、[sharpemu](#sharpemu)<br>**Xbox / 360：** [xemu](#xemu)、[xenia](#xenia)、[XenonRecomp](#xenonrecomp)、[UnleashedRecomp](#unleashedrecomp)<br>**WebAssembly：** [wasmtime](#wasmtime)<br>**Switch 2：** [nxnative](#nxnative)、[NX2Apple](#nx2apple)、*[MacNativeGames](#macnativegames)（部分作品，实验性）*<br>**PS4：** [bloodborne-mac](#bloodborne-native-for-mac)、[PS4Recomp](#ps4recomp)、[ps4-native-mac](#ps4-native)、[GR2port](#gravity-rush-2-native-port)、[driveclub-recomp](#driveclub-native-port) |
| iOS / iPadOS | **Windows x86/x64：** [Madeira](#madeira)、[iDeck](#ideck)、[BCD Games](#bcd-games)、[playport](#playport)、[Porthole](#porthole)；*[WineGlass](#wineglass)（范围有限）*、[Madeira](#madeira)、[BCD Games](#bcd-games)、[Porthole](#porthole)；*[recomp-kit](#recomp-kit)（范围有限）*；*[populous-recomp](#populous-recomp)（范围有限）*、[projectreach](#halopad)<br>**Linux x86/x64：** [ish](#ish)、[UTM](#utm)<br>**Linux arm64：** [UTM](#utm)、*[LinPad](#linpad-os)（仅 iPadOS，预发布）*<br>**macOS：** *[Henge](#henge)（完整 macOS Guest）*；*[CyPort](#cyport)（范围有限）*、[agepad](#agepad)<br>**PC：** [sts2-ios](#杀戮尖塔-2-ios)<br>**Android：** [Husk](#husk)<br>**DOS / Windows 3.x–9x：** *[UTM SE](#utm)（DOS 整机模拟）*；[RetroArch](#retroarch)、[Provenance](#provenance)（仅 DOS）<br>**GB / GBC / GBA：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**Nintendo DS：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**Nintendo 3DS：** [Folium](#folium)；[Provenance](#provenance)（已列出 3DS 核心，受构建和机型限制）<br>**Nintendo 64：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[goldenpad](#goldenpad)<br>**GameCube / Wii：** *[dolphin-ios](#dolphinios)（依赖 JIT 的测试版）*<br>**Switch 1：** [nxnative](#nxnative)、[NX2Apple](#nx2apple)、[Touchable](#touchable)、[MacNativeGames](#macnativegames)、*[S2Arm](#s2arm)*<br>**Switch 2：** *[S2Arm](#s2arm)（时之笛、咚奇刚 蕉力全开）*、*[NX2Apple](#nx2apple)（部分作品）*<br>**PS1 / PS2：** [RetroArch](#retroarch)、[Provenance](#provenance)、[Folium](#folium)（仅 PS1）；*[Play-](#play)（PS2，依赖 JIT，非 App Store 发行）*<br>**PS3：** *[Bakugan Recomp](#bakugan-battle-brawlers-ios-recomp)*<br>**PS4：** *[Husk](#husk)*、[god-of-war-3-ios](#olympus-god-of-war-iii)<br>**Sega Dreamcast：** [Provenance](#provenance)；*[iFly](#ifly)（基于 Flycast 的 iOS 测试版）*<br>**Xbox 360：** *[NativeiOSPorts](#native-ios-ports)（部分作品）*<br>**NES / 红白机：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**SNES / 超级任天堂：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**Virtual Boy：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Pokémon mini：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**世嘉 Master System / Game Gear：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**世嘉 Genesis / Mega Drive：** [RetroArch](#retroarch)、[Delta](#delta)、[Provenance](#provenance)、[Folium](#folium)<br>**世嘉 CD / 32X：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**世嘉土星：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**世嘉 SG-1000：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**PSP：** [ppsspp](#ppsspp)、[RetroArch](#retroarch)、[Provenance](#provenance)<br>**街机：** [MAME4iOS](#mame4ios)（MAME）；[RetroArch](#retroarch)（已收录的街机核心）<br>**世嘉 NAOMI / Atomiswave：** *[iFly](#ifly)（测试版）*<br>**Atari 2600 / 5200 / 7800：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Atari Jaguar：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Atari Lynx：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Atari 8 位电脑：** [Provenance](#provenance)<br>**Neo Geo / Neo Geo CD：** [RetroArch](#retroarch)；[Provenance](#provenance)（Neo Geo，不含 CD）<br>**Neo Geo Pocket / Color：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**WonderSwan / Color：** [RetroArch](#retroarch)、[Provenance](#provenance)、[Folium](#folium)<br>**ColecoVision：** [RetroArch](#retroarch)、[Provenance](#provenance)、[Folium](#folium)<br>**Intellivision：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Vectrex：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**PC Engine / TurboGrafx：** [RetroArch](#retroarch)、[Provenance](#provenance)（含所列 CD / SuperGrafx 核心）<br>**PC-FX：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**NEC PC-98：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**MSX：** [RetroArch](#retroarch)<br>**Amiga：** [RetroArch](#retroarch)<br>**Commodore 64 等 8 位电脑：** [RetroArch](#retroarch)<br>**ZX Spectrum：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Sharp X68000：** [RetroArch](#retroarch)<br>**Panasonic 3DO：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Philips CD-i：** [Provenance](#provenance)<br>**Magnavox Odyssey²：** [Provenance](#provenance)<br>**BBC Micro：** [RetroArch](#retroarch)<br>**Amstrad CPC / GX4000：** [RetroArch](#retroarch)<br>**Enterprise 128：** [Provenance](#provenance)<br>**Watara Supervision：** [RetroArch](#retroarch)、[Provenance](#provenance)<br>**Fairchild Channel F：** [RetroArch](#retroarch)<br>**Palm OS：** [RetroArch](#retroarch)<br>**经典冒险游戏引擎：** [scummvm](#scummvm)；[RetroArch](#retroarch)（ScummVM 核心；仅支持列表中的游戏）<br>**Xbox：** [projectreach](#halopad) |
| FreeBSD | **PS3：** [rpcs3](#rpcs3) |
| Android | **Windows：** [winlator](#winlator)、[Boxedwine](#boxedwine)、[DroidDeck](#droiddeck)、[nfsu2-recompiled](#need-for-speed-underground-2-recompiled)、[BatmanArkhamCityRecomp](#batman-arkham-city-recomp)<br>**Linux：** [DroidDeck](#droiddeck)<br>**Android：** 原生<br>**经典主机：** [mgba](#mgba)、[melonDS](#melonds)、[dolphin](#dolphin)、[ppsspp](#ppsspp)、[azahar](#azahar)、[Vita3K](#vita3k)、[flycast](#flycast)<br>**PS1 / PS2：** [RetroArch](#retroarch)、[NetherSX2-classic](#nethersx2-classic)<br>**Switch：** [Eden](#eden)、[BOTWRecompAndroid](#botwrecompandroid)、[TOTKDroid](#totkdroid)、[LASRecompAndroid](#lasrecompandroid)<br>**PS4：** [GR2port](#gravity-rush-2-native-port)<br>**iOS：** [iDroid](#idroid)（仅 ARM64）<br>**iPadOS：** [iDroid](#idroid)（仅 ARM64） |
| OPPO Pad Mini (OPD2515) | **macOS 27.3：** *[OPPO-Pad-Mini-macOS-Release](#oppo-pad-mini-macos)（裸机双启动）* |
| Redmi K40 / POCO F3（alioth） | **SteamOS：** *[SteamOSforAlioth](#steamosforalioth)*（替换 Android）<br>**Windows：** [Proton](#proton)、[FEX](#fex)<br>**Linux：** 原生 |
| 浏览器 | **DOS：** [v86](#v86)、[JSLinux](#jslinux)<br>**旧版 Windows：** [v86](#v86)、[JSLinux](#jslinux)<br>**Linux：** [v86](#v86)、[JSLinux](#jslinux)、[cheerpx-meta](#cheerpx)<br>**Android：** *[wasmdroid](#wasmdroid)*<br>**WebAssembly：** 原生 |
| Switch 1（自制系统） | **GBA / GBC / GB：** [mgba](#mgba)、[RetroArch](#retroarch)<br>**DS / N64 / PS1 / PSP：** [RetroArch](#retroarch)（取决于核心）<br>**Dreamcast：** [flycast](#flycast)<br>**Linux：** [Lakka](#lakka)<br>**通过 Linux 运行 Windows：** [box64](#box64)、[wine](#wine)<br>**PS4：** [OlympusPort](#olympusport) |
| PS5（已破解） | **GBA / GBC / GB / PS2：** [PS5_RetroArch](#ps5-retroarch)<br>**Switch：** [ProsperoEden](#prosperoeden)<br>**Android（arm64 游戏）：** *[Hydroid](#hydroid)*<br>**Linux：** [ps5-linux-loader](#ps5-linux)<br>**通过 Linux 运行 Windows：** [ps5-linux-loader](#ps5-linux)、[Proton](#proton) |
| PS Vita（自制软件） | **macOS（ARM64，仅单作）：** *[mina-recomp](#mina-recomp)* |
| Apple 芯片 Mac | **Linux arm64：** [Aurora Silicon](#aurora-silicon)（原生启动；测试版） |
| Switch OLED | **iPadOS：** [ios-on-switch-lmao](#ipados-on-switch-oled)（仅 OLED 机型） |

## 技术路线

项目按实现路线所依赖的机制分组。选择最贴近你问题的类别；许多路线会组合两种或更多机制。

### 兼容层

#### WSL

**路线：** Linux x86/x64 与 arm64 → Windows 10/11 · **状态：** 成熟 · **类型：** 带系统集成的轻量虚拟机

Windows Subsystem for Linux 在轻量虚拟机中运行真实 Linux 内核，并与 Windows 集成文件系统、网络与进程启动。WSLg 增加了 GUI 应用支持。它是在 Windows 上运行 Linux 工具链的默认方式，但不是完整桌面替代品，也不能让任意 Linux 内核模块或硬件直通工作。

[源码](https://github.com/microsoft/WSL) · [文档](https://learn.microsoft.com/windows/wsl/)

#### DroidDeck

**路线：** Windows x86/x64 游戏与 Linux 应用 → Arm64 Android · **状态：** 活跃 · **类型：** Linux 运行时中的 ARM64 Proton 与 FEX

DroidDeck 在 Android 本地运行 Valve 的 Steam 客户端及 Big Picture，通过 ARM64 Proton 运行 Windows 游戏，由 FEX 执行 x86 代码；其 Linux 运行时也支持桌面应用。需要 Android 9 或更高版本及受支持的 Adreno GPU（730 及更新型号，或 8xx）；Adreno 6xx 支持仍属实验性，Mali、Xclipse、PowerVR 与 Adreno 710 不受支持。无需 root，但兼容性和性能因设备而异，并需关闭 Android 的子进程限制。

[源码](https://github.com/Droid-Deck/DroidDeck)

#### iDroid

**路线：** iOS / iPadOS 27.2.1 → ARM64 Android · **状态：** 活跃 · **类型：** ARM64 内核兼容层

通过 ARM64 原生执行和内核兼容层，在 Android 应用中运行 iOS 和 iPadOS 27.2.1。项目称 iOS 支持较成熟，应用兼容性不一。界面刷新率不等于游戏帧率。

[官网](https://idroid.run/) · [项目源码](https://github.com/tiann/iDroid)

#### darling

**路线：** macOS 应用 → Linux · **状态：** 实验性 · **类型：** Darwin/macOS 兼容层

Darling 在 Linux 之上实现 macOS 的 Mach IPC、POSIX 与 Darwin 系统调用接口，并重新实现 Apple 框架。它使用类似 Wine prefix 的 DPREFIX。命令行工具是目前最可用的目标；GUI、AppKit 与 Metal-on-Vulkan 后端仍在开发中。它尚不支持 `.mpkg` 安装包，且 prefix 需要 overlayfs。

[源码](https://github.com/darlinghq/darling)

#### waydroid

**路线：** Android 应用 → Linux（Arm 与 x86） · **状态：** 活跃 · **类型：** 基于容器的 Android 运行时

Waydroid 使用命名空间在 Linux 容器中启动完整 Android 系统镜像，共享宿主内核。它是 Linux 手机与桌面运行 Android 应用的常见路线。它需要支持 binder 的兼容内核，不附带 Google Play 服务；在 x86 上运行 Arm 应用通常需要 libhoudini 或 libndk 之类的原生桥接。

[源码](https://github.com/waydroid/waydroid)

#### xnulinux

**路线：** macOS 用户空间 → ARM64 Linux · **状态：** 活跃 · **类型：** 托管式 XNU 内核

通过托管式 XNU 内核模块，在 ARM64 Linux 上并行运行 macOS 用户空间。作者分别在裸机 NVIDIA DGX Spark 和 Apple 芯片 Mac 上的 ARM64 Linux 虚拟机中展示了 macOS 桌面与应用。未公布游戏兼容性或帧率数据。

[项目源码](https://github.com/AFK-surf/xnulinux)

#### Mac.apk

**路线：** Android 应用 → Apple silicon 上的 macOS 26.4+ · **状态：** 活跃 · **类型：** Android 应用环境

Mac.apk 直接在 macOS 上实现 Android 应用环境，而不是在模拟器或虚拟机中启动 Android。应用以普通 Mac 进程运行，使用 Mac 的 GPU，arm64 代码原生执行；旧式 32 位 ARM 原生库由重编译器处理。它需要 macOS 26.4 或更高版本与 Apple silicon；按其兼容性列表，71 款测试应用中 58 款可完整运行（2026 年 10 月）。它仍是 alpha 软件，且应用以你的 macOS 用户权限运行，没有手机式沙箱。

[源码](https://github.com/kksimp/Mac.apk) · [兼容性](https://github.com/kksimp/Mac.apk/blob/main/COMPATIBILITY.md)

#### wine

**路线：** Windows x86/x64 与 Windows 3.x/9x 软件 → Linux、macOS 及其他类 Unix 系统 · **状态：** 成熟 · **类型：** API 兼容层

Wine 把 Windows NT 的用户态与内核接口重新实现为 Unix 库，使 Windows PE 二进制无需安装 Windows 即可运行。它是 Proton、CrossOver、Hangover 与 Winlator 的基础。在 Arm 宿主上，Wine 需要搭配 FEX、Box64 或 Rosetta 2，因为 Wine 本身不翻译 x86 指令。反作弊、内核驱动、部分 DRM 与深度集成的 Windows 组件仍是常见失败点。

[官网](https://www.winehq.org/) · [源码](https://github.com/wine-mirror/wine)

#### winlator

**路线：** Windows x86/x64 应用 → Arm Android · **状态：** 活跃 · **类型：** 打包 Wine 与 Box86/Box64 的 Android 应用

Winlator 将 Wine、Box86/Box64 与图形驱动打包成 Android 应用，用于运行 Windows 游戏与工具。它在 Snapdragon/Adreno 设备上效果最好，更适合较旧或较简单的游戏。需要预期散热限制、驱动相关错误、不支持内核反作弊，以及并不轻松的配置过程。

[源码](https://github.com/brunodev85/winlator)

#### hangover

**路线：** Windows x86/x64 应用 → Arm64 Linux · **状态：** 活跃 · **类型：** 使用 ARM64EC 与 FEX 的 Wine WoW64

Hangover 使用 ARM64EC 与模拟器 DLL，在 Arm64 Wine 上运行 x86 与 x86-64 Windows 应用。只有应用代码被模拟；Windows 与 Unix 调用在模拟器之外原生执行。它也能运行原生 Arm64 Windows 二进制。仅支持 Arm64 Linux，DXVK 需要 Vulkan 1.3 驱动，且项目明确处于实验阶段。

[源码](https://github.com/AndreRH/hangover)

#### apksim

**路线：** Android APK → Apple 芯片 Mac（交互窗口）；Linux x86_64 / arm64（Docker 无界面 UI 测试） · **状态：** 活跃 · **类型：** Android 兼容层与测试运行器

apksim 用单个进程运行兼容的 APK，在 Apple 芯片 Mac 上可打开交互窗口。Linux 路线用于在 x86_64 和 arm64 上通过 Docker 运行无界面的 Android UI 测试，不需要 KVM。运行环境不含 Google Play 服务，暂不支持 Flutter，原生库须匹配宿主的 ABI。上游兼容看板只记录部分公开 APK 在 Linux arm64 上的启动结果。

[源码](https://github.com/aglose/apksim) · [Linux 与 Docker](https://apksim.dev/latest/linux-and-docker/) · [Linux arm64 启动结果](https://apksim.dev/compatibility/)

#### Boxedwine

**路线：** 16/32 位 Windows 应用 → Windows、macOS、Linux 与 Web · **状态：** 活跃 · **类型：** CPU 模拟加 Wine

Boxedwine 模拟 32 位 Linux 内核与 CPU，再在其中运行 32 位 Wine。它通过宿主库支持 OpenGL、Direct3D 与 Vulkan，并提供 Emscripten/Web 构建。它适合在现代 64 位系统上运行旧的 32 位 Windows 软件，但仅支持 32 位，且带有模拟开销；Web 构建没有 JIT，速度较慢。

[源码](https://github.com/danoon2/Boxedwine)

#### Husk

**路线：** Android 应用与游戏（arm64）→ iPhone/iPad；实验性 PS4 游戏 → iPhone/iPad · **状态：** 活跃 · **类型：** Android 兼容层与模拟器

Husk 在 iOS 上运行 Android APK。其翻译层直接在 iPhone CPU 上执行游戏的 64 位 Android 代码，并提供 Android 的 C 库、Java 调用、通过 ANGLE 的 OpenGL ES、通过 MoltenVK 的 Vulkan、音频、触摸与控制器；QEMU/LineageOS 模拟模式用于翻译层无法运行的应用。它需要 iOS 16 或更高版本，通过 SideStore、AltStore 或 TrollStore 侧载，通过 StikJIT、StikDebug 或越狱获得 JIT，并使用 arm64-v8a APK。纯 Java 应用需要较慢的模拟路径，Play 服务显示为已安装但未登录。Husk 3.0 还加入了面向 PKG 与文件夹游戏的实验性 PS4 层。

[源码](https://github.com/Leviidev/Husk)

#### Proton

**路线：** Windows 游戏 → Linux（Steam Deck 与桌面 Steam） · **状态：** 成熟 · **类型：** 带图形翻译的 Wine 发行版

Proton 将 Wine 与 DXVK、VKD3D-Proton、FAudio 及游戏专用补丁打包，并与 Steam Play 集成。它是 Linux 上运行大多数 Windows 游戏的默认路线，但不是通用 Windows 桌面，带内核反作弊或不支持启动器的游戏仍可能失败。Valve 的 README 明确指出，Arm64 Proton 面向 Arm Steam，而不是通过 FEX 运行的 x86 Steam。

[源码](https://github.com/ValveSoftware/Proton)

<a name="linpad-os"></a>

#### LinPad

**路线：** Linux（Alpine）桌面应用 → M1 及更新款 iPad · **状态：** 活跃 · **类型：** 本地 Linux 环境

LinPad OS 是面向 iPad 的预发布 Linux 桌面环境，基于 Alpine Linux。它以 iPad 应用的形式本地运行，提供平铺桌面、终端与 Alpine 软件包，可运行 VS Code、Firefox、Python、Node.js、Git 等桌面程序。它面向 iPadOS 17 或更高版本、M1 及更新款 iPad，需要用你自己的 Apple ID 侧载，并在快速模式下通过 StikDebug 启用 ARM64 JIT。它不支持 Docker、Steam 或 x86 游戏，也不会取代 iPadOS。

[官网](https://linpados.com/) · [源码](https://github.com/fspecii/LinPad)

#### Madeira

**路线：** Windows PC 游戏 → iPhone 与 iPad 本地运行 · **状态：** 活跃 · **类型：** 本地兼容运行时

用 Wine、FEX 和 Metal 在 iPhone 与 iPad 本地运行兼容的 Windows 游戏。需要 Steam 客户端的游戏可通过 Madeira Dock 使用 Valve 的 Windows Steam 客户端，游戏不靠另一台电脑串流。

[源码](https://github.com/willfaust/Madeira)

#### PlayCover

**路线：** iOS 应用与游戏 → Apple silicon 上的 macOS 12+ · **状态：** 活跃 · **类型：** 原生应用兼容封装

PlayCover 将 iOS 应用放入模拟 iPad 环境的兼容封装中，让它们在 Apple silicon 上原生运行，并提供鼠标、键盘、手柄支持及自定义触控按键映射。它导入合法取得的已解密 IPA，不负责解密应用，也不启动完整 iOS 虚拟机。不支持 Intel Mac；应用兼容性、登录流程与游戏操作适配因作品而异。

[源码](https://github.com/PlayCover/PlayCover) · [文档](https://docs.playcover.io/)

#### playport

**路线：** Windows PC 游戏 → iPhone 本地运行 · **状态：** 活跃 · **类型：** Windows 游戏启动器及运行时

使用基于 Madeira 的运行时在 iPhone 本地运行部分 Windows 游戏。开发者记录了多个商店的游戏库与《传送门 2》游玩测试；商店登录和下载不代表支持 Valve 的 Steam 大屏模式。

[源码](https://github.com/playportdev/playport) · [发行说明](https://playport.dev/releases/)

#### iDeck

**路线：** Windows PC 游戏 → iPhone 本地运行 · **状态：** 活跃 · **类型：** 基于 Madeira 的 Steam 大屏启动器

通过 Madeira 在设备本地运行 Windows 游戏，并提供真正的 Valve Steam 大屏模式。项目记录了一台 iPhone 上的 Steam 互动登录和本地游玩；iPad 是目标平台，仍待实测。

[源码](https://github.com/kuscholar/iDeck)

#### touchHLE

**路线：** 早期 iOS 应用（iPhone OS 2.x–4.0） → Windows、macOS、Android 与 Linux 构建 · **状态：** 活跃 · **类型：** 高级模拟器

touchHLE 不模拟 iPhone 硬件。它取代 iOS 的位置，自行实现 Foundation、UIKit、OpenGL ES 与 OpenAL，由 Dynarmic 执行 32 位应用代码。它面向早期游戏而非现代应用。兼容性由社区数据库跟踪，但该时期的大多数应用仍无法运行，64 位 iOS 明确不在范围内。

[源码](https://github.com/touchHLE/touchHLE) · [兼容性数据库](https://appdb.touchhle.org/)

#### Porthole

**路线：** Windows PC 游戏 → iPhone 与 iPad 本地运行 · **状态：** 活跃 · **类型：** 基于 Madeira 的多商店启动器

基于 Madeira 的 iPhone／iPad 本地游戏启动器。作者报告《异星工厂》在 M4 iPad Pro 约 57 FPS。公开版文档仍列出 JIT，另有 AOT 实验，不代表公开版已普遍支持免 JIT。

[源码](https://github.com/tylerkaska112/Porthole)

#### Hydroid

**路线：** Android 游戏（arm64）→ PS5（已破解） · **状态：** 活跃 · **类型：** Android API 兼容层与 ARM 到 x86-64 即时翻译

Hydroid 使用 Dynarmic 将游戏的 arm64 代码即时翻译为 x86-64，并实现所需的 Android C/Java 接口，以及图形、音频与输入服务。支持的游戏各自封装成 PS5 homebrew 应用，无需 Android 系统镜像。仅支持带 `lib/arm64-v8a` 的 APK；兼容性取决于逐游戏的引擎/API 适配和测试版本。需要能运行 homebrew 的 PS5，游戏文件由用户自行提供。

[源码](https://github.com/ZiZc3/Hydroid)

<a name="redroid"></a>

#### redroid-doc

**路线：** Android → 使用 Docker、Podman 或 Kubernetes 的 Linux 宿主 · **状态：** 活跃 · **类型：** 多架构 Android 容器

redroid 在 arm64 与 amd64 Linux 宿主上以容器方式运行 Android，支持 GPU 与可选的 x86 上 Arm 应用原生桥接。它面向云 Android 与远程设备工作负载。它不是桌面 Android 模拟器，不捆绑 Google Mobile Services，宿主内核必须提供所需的 Android 特性。

[源码](https://github.com/remote-android/redroid-doc)

#### libhybris

**路线：** Android 硬件库 → 基于 glibc 的 Linux 发行版 · **状态：** 活跃 · **类型：** 底层兼容胶水

libhybris 让 glibc 系统加载并使用基于 bionic 的 Android 硬件适配层与驱动。它支撑了 Android 派生内核上的 Sailfish OS、Halium 与 Ubuntu Touch。它属于基础设施而非面向用户的模拟器：与发行版高度相关、层次很低，只在宿主内核与硬件匹配时有用。

[源码](https://github.com/libhybris/libhybris)

#### Whisky

**路线：** Windows 游戏 → Apple 芯片 Mac · **状态：** 见项目说明 · **类型：** Wine 封装

在 macOS 14 及更新版本通过本地 Wine 容器运行 Windows 游戏；上游已停止主动维护。

[来源](https://github.com/Whisky-App/Whisky)

#### WineGlass

**路线：** Windows x86/x64 → iPhone · **状态：** 实验性 · **类型：** JIT 翻译与 Win32 兼容

通过 blink JIT 和 Win32 兼容层在 iPhone 上运行部分 Windows x86/x64 程序。仍为实验项目，不能视为广泛的游戏兼容。

[源码](https://github.com/Contonion/WineGlass)

#### CrossOver

**路线：** Windows 应用与游戏 → macOS（Intel 与 Apple silicon）及 Linux · **状态：** 专有 · **类型：** 商业 Wine 发行版

CrossOver 是 CodeWeavers 提供支持的 Wine 版本，带有安装器、完善界面与针对应用的修复。在 Apple silicon 上，它通过 Rosetta 2 运行 x86 Windows 二进制，并可使用 Apple 的 D3DMetal 或基于 Vulkan 的图形路径。它是在 Mac 上运行许多 Windows 生产力应用最省心的方式，但属于付费软件，也无法解决反作弊或驱动级依赖。

[官网](https://www.codeweavers.com/crossover)

#### GOW3rehooked

**路线：** PS4 → Windows · Linux（独立构建） · **状态：** 测试版 · **类型：** 单作 PS4 兼容运行层

用独立的 PS4 HLE 运行层和 Vulkan 运行 PS4《战神 III 重制版》，无需 shadPS4。各宿主为独立构建：**Windows** 10/11 x86-64（标准版 x86-64-v3/AVX2，实验性 AVX1 版）；**Linux** x86-64 AppImage（AMD GPU 需 Mesa RADV 26.2+）。需自备 v1.02 美版 CUSA01623 或欧版 CUSA01715；不包含游戏代码或资源。

[源码](https://github.com/cuesta4/GOW3rehooked)

#### BCD Games

**路线：** Windows PC 游戏 → iPhone 与 iPad 本地运行 · **状态：** 实验性 · **类型：** 基于 Madeira 的兼容应用

iPhone 与 iPad 本地运行 Windows 游戏的应用。项目记录 Steam 游戏库下载，以及用 BCD Dock 通过 Valve 的 Windows Steam 客户端启动游戏。兼容情况取决于游戏和设备。

[源码](https://github.com/thebcd69/bcd-games)

### 二进制翻译与用户态模拟

#### FEX

**路线：** x86 与 x86-64 Linux 二进制 → Arm64 Linux · **状态：** 成熟 · **类型：** 带 JIT 的用户态模拟器

FEX 在 Arm64 Linux 上运行 32 位与 64 位 x86 Linux 程序，常与 Wine 或 Proton 搭配运行 Windows 游戏。它把图形等 API 调用转发给宿主库以减少开销。它需要 x86-64 根文件系统，以及 ARMv8.0-A 或更新、带 FEAT_FP 与 FEAT_CRC32 的硬件。性能与兼容性高度依赖应用本身，以及其依赖库被 thunk 的程度。

[源码](https://github.com/FEX-Emu/FEX)

#### box64

**路线：** x86-64 Linux 二进制 → Arm64、RISC-V 64 与 LoongArch Linux · **状态：** 成熟 · **类型：** 带动态重编译器的用户态模拟器

Box64 在非 x86 的 64 位小端宿主上翻译 x86-64 Linux 程序，并包装 libc、SDL、OpenGL、Vulkan 等原生库。其 DynaRec 通常比纯解释快 5–10 倍。它支持 Wine64 与 Proton；32 位 Windows 组件需要 Box86 或 Box32。在低端 Arm 或 RISC-V 板卡上，Unity 游戏与需要 OpenGL 3+ 的作品仍可能很困难。

[源码](https://github.com/ptitSeb/box64) · [兼容性列表](https://box86.org/app/)

#### blink

**路线：** x86-64 Linux 二进制 → Linux、macOS 及其他 POSIX 宿主 · **状态：** 活跃 · **类型：** 极简用户态模拟器

blink 是一个体积很小、带 JIT 与解释器的 x86-64-linux 用户态模拟器，设计为 `qemu-x86_64` 的更简单替代品。它可以运行 Linux 二进制，包括完整 chroot，并支持调试与跟踪。它实现的是 Linux ABI 而非完整系统硬件，部分 Linux API（例如 System V 消息队列）不受支持。

[源码](https://github.com/jart/blink)

#### ish

**路线：** x86 Linux 用户空间 → iOS 与 iPadOS · **状态：** 活跃 · **类型：** 带系统调用翻译的用户态 x86 模拟

iSH 通过模拟 x86 并翻译 Linux 系统调用，在 iOS 上运行 Alpine Linux shell。它的解释器使用 threaded code 而非 JIT，因此可以上架 App Store。它适合 shell 工具与小型 Linux 实用程序，但仅支持 32 位 x86，无法使用 GPU 加速，重负载下很慢。

[源码](https://github.com/ish-app/ish) · [App Store](https://apps.apple.com/app/ish-shell/id1436902243)

#### box86

**路线：** x86 Linux 二进制 → 32 位 Arm Linux（以及带 32 位用户态的 64 位宿主） · **状态：** 活跃 · **类型：** 带动态重编译器的用户态模拟器

Box86 是 Box64 的 32 位姊妹项目。它需要 32 位子系统与工具链，因此常用于多架构 Arm 系统，并与 Box64 搭配处理 32 位 Windows 组件。它可以包装原生库来提速。在 Switchroot Linux 上，由于缺少 Armhf NVIDIA GPU 驱动，带加速的 32 位游戏很难运行。

[源码](https://github.com/ptitSeb/box86)

#### Rosetta 2

**路线：** x86-64 macOS 应用 → Apple silicon macOS · **状态：** 成熟，已宣布终止时间表 · **类型：** Apple 二进制翻译器

Rosetta 2 通过提前翻译与 JIT 路径，在 Apple silicon 上运行 x86-64 macOS 应用。它不翻译内核扩展，也不翻译虚拟化 x86-64 平台的虚拟机应用，且不支持 AVX-512。Apple 现在表示完整 Rosetta 支持将在 macOS 27 结束；从 macOS 28 起只保留面向部分年久失修游戏的子集。请围绕这一期限做规划。

[文档](https://developer.apple.com/documentation/apple-silicon/about-the-rosetta-translation-environment) · [2026 支持通知](https://developer.apple.com/news/?id=w5ngl9k2) · [支持文章](https://support.apple.com/en-us/102527)

#### Windows on Arm x86/x64 模拟

**路线：** x86 与 x64 Windows 应用 → Arm 上的 Windows 11 · **状态：** 成熟 · **类型：** 操作系统内置模拟

Windows 11 on Arm 透明地模拟 x86 与 x64 用户态应用；近期版本中改进后的模拟器通常被称为 Prism。它无需额外组件，是 Snapdragon 等 Arm PC 上运行旧 Windows 应用的默认路线。内核驱动、反作弊、部分指令集扩展与性能敏感负载仍然容易出问题。

[文档](https://learn.microsoft.com/windows/arm/apps-on-arm-x86-emulation)

### 图形 API 翻译

#### dxvk

**路线：** Direct3D 8/9/10/11 → Vulkan · **状态：** 成熟 · **类型：** 图形 API 翻译层

DXVK 将 Direct3D 8、9、10、11 翻译为 Vulkan，是 Proton 的核心组件。它支持状态缓存、图形管线库与 HUD，也能在 Windows 上使用。它需要较新的 Vulkan 驱动；Direct3D 12 需要 VKD3D-Proton。驱动错误与反作弊是常见阻碍。

[源码](https://github.com/doitsujin/dxvk) · [驱动支持 Wiki](https://github.com/doitsujin/dxvk/wiki/Driver-support)

#### angle

**路线：** OpenGL ES 2.0/3.0/3.1 → Vulkan、Direct3D 9/11、桌面 OpenGL、OpenGL ES、Metal 或 WebGPU · **状态：** 成熟 · **类型：** 图形 API 翻译层

ANGLE 将 OpenGL ES 调用翻译为宿主图形 API。它是 Windows 上 Chrome 与 Firefox 的默认 WebGL 后端，也广泛用于浏览器、模拟器与应用。它实现的是 OpenGL ES，而不是完整桌面 OpenGL API，不同后端的特性支持也不同。

[源码](https://github.com/google/angle)

#### vkd3d-proton

**路线：** Direct3D 12 → Vulkan · **状态：** 成熟 · **类型：** 图形 API 翻译层

VKD3D-Proton 在 Vulkan 上实现完整 Direct3D 12 API，是 Proton 的 D3D12 后端。它积极使用现代 Vulkan 特性来提升性能与游戏兼容性。它需要 Vulkan 1.3 与较强的 descriptor indexing 支持，并不是独立 vkd3d API 的直接替代品。

[源码](https://github.com/HansKristian-Work/vkd3d-proton)

#### MoltenVK

**路线：** Vulkan → macOS、iOS、tvOS 与 visionOS 上的 Metal · **状态：** 遗留/已弃用 · **类型：** Vulkan 可移植性实现

MoltenVK 在 Metal 上实现 Vulkan 1.4，并将 SPIR-V 着色器转换为 Metal Shading Language。它仍被模拟器与跨平台引擎广泛使用。Khronos 已将其弃用，仓库转为社区尽力维护；它仍是 Intel Mac 与 iOS 的推荐选项，但在 Apple silicon Mac 上，KosmicKrisp 现在是首选。

[源码](https://github.com/KhronosGroup/MoltenVK)

#### KosmicKrisp

**路线：** Vulkan → Apple silicon macOS 26+ 上的 Metal 4 · **状态：** 活跃 · **类型：** Mesa Vulkan 驱动

KosmicKrisp 是 LunarG 基于 Mesa 的 Vulkan 驱动，目标后端是 Apple silicon 上的 Metal。它符合 Vulkan 1.4，随 LunarG Vulkan SDK 提供，是现代 Apple silicon 上运行 DXVK 与 VKD3D-Proton 的推荐 Vulkan 路径。它不支持 Intel Mac，需要 macOS 26+ 与 Metal 4，其 iOS 构建尚未在 Mesa 树中启用。

[文档](https://docs.mesa3d.org/drivers/kosmickrisp.html) · [Vulkan SDK](https://vulkan.lunarg.com/)

#### Zink

**路线：** OpenGL → Vulkan · **状态：** 活跃 · **类型：** Mesa Gallium 驱动

Zink 是 Mesa 的 Gallium 驱动，发出 Vulkan 调用而不是直接面向 GPU。它在只暴露 Vulkan 的设备上提供桌面 OpenGL，也可通过 Vulkan-on-Metal 驱动用于 Apple silicon。可达到的 OpenGL 版本取决于底层 Vulkan 驱动的特性，性能通常低于原生 OpenGL 驱动。

[文档](https://docs.mesa3d.org/drivers/zink.html)

#### Game Porting Toolkit

**路线：** Windows 游戏 → Apple silicon macOS（评估）；Windows 游戏代码 → 原生 Mac 移植 · **状态：** 专有 · **类型：** Apple 移植工具包

Apple 的 Game Porting Toolkit 组合了 D3DMetal（Direct3D 9/10/11/12 到 Metal）、Metal 着色器转换器、性能分析工具，以及用于运行 Windows 游戏二进制的 Wine 评估环境。它的用途是在制作原生移植前评估性能与验证着色器，而不是作为可发行的 Windows 兼容层。不同作品结果差异很大，反作弊与启动器仍是障碍。

[文档](https://developer.apple.com/games/game-porting-toolkit/)

### 虚拟机与全系统模拟

#### lima

**路线：** Linux 虚拟机 → macOS、Linux 与 NetBSD 宿主 · **状态：** 活跃 · **类型：** Linux 虚拟机管理器

Lima 启动带自动文件共享与端口转发的 Linux 虚拟机，理念类似 macOS 上的 WSL2。它支持 containerd、Docker、Podman 与 Kubernetes，底层使用 QEMU 或 Apple Virtualization 框架。它只支持 Linux Guest，且以命令行为主，因此不是运行 Windows 或 macOS Guest 的路线。

[源码](https://github.com/lima-vm/lima) · [官网](https://lima-vm.io/)

#### qemu

**路线：** 任意受支持的 Guest 架构 → 多种宿主系统；全系统与 Linux 用户态 · **状态：** 成熟 · **类型：** 模拟器与虚拟机监视器

QEMU 可以模拟完整机器，也可以为另一种架构运行 Linux 用户态二进制。配合 KVM、HVF 或其他 hypervisor 时，同架构 Guest 可接近原生速度；没有加速时使用 TCG 动态翻译。全系统性能与设备模拟差异很大，用户态 QEMU 只覆盖 Linux ABI。

[官网](https://www.qemu.org/) · [源码](https://github.com/qemu/qemu)

#### steamac

**路线：** ARM64 SteamOS 与 Windows/Linux x86 游戏 → Apple silicon 上的 macOS 15+ · **状态：** 活跃 · **类型：** GPU 加速 SteamOS 虚拟机

steamac（以 FX Steam Launcher 发布）通过 libkrun/Hypervisor.framework 虚拟机启动 Valve 的 ARM64 Steam Frame 镜像。Windows 游戏使用 Proton + FEX，Linux x86 游戏使用 FEX；GPU 加速经 Venus 与 virglrenderer，再由 MoltenVK 或 KosmicKrisp（macOS 26+）转换到 Metal。它支持 Steam 游戏模式、KDE 桌面、手柄与 CoreAudio 音频。它需要 Apple silicon 与约 150 GB 可用空间；DirectX 12 支持有限，首次着色器编译可能造成长时间卡顿，拒绝虚拟机的反作弊系统无法使用。应用在用户接受许可后从 Valve 下载 SteamOS；项目与 Valve 无隶属关系。

[源码](https://github.com/fxgl/steamac) · [官网](https://fxgl.github.io/steamac/)

#### Henge

**路线：** Arm64 macOS → A14 / M1 或更新芯片上的 iOS / iPadOS 17+ · **状态：** 活跃 · **类型：** 使用 Arm64-to-Arm64 JIT 的全系统模拟器

Henge 使用自研 JIT、软件 MMU、设备模型和以 Metal 为后端的虚拟 GPU 启动完整 macOS Guest，而非基于 QEMU 或 Virtualization.framework。它从 Apple 下载恢复镜像并直接在设备上安装 macOS，无需 Mac。0.1 版本确认 Sequoia 15.6.1、Safari、Discord 及剪贴板/文件共享在 iPhone 17 Pro 上可用；iPad 支持尚未经过实机测试。它需要侧载、JIT 和约 43 GB 可用存储空间。Apple 账户登录会失败，图形兼容性有限，模拟运行也比真实 Mac 慢；安装器提供的更新 macOS 版本仍未测试。macOS 与启动 ROM 从 Apple 下载，不随 Henge 分发。

[源码](https://github.com/Leviidev/Henge) · [架构说明](https://github.com/Leviidev/Henge/blob/main/docs/architecture.md) · [0.1 版本](https://github.com/Leviidev/Henge/releases/tag/0.1)

#### UTM

**路线：** Windows、Linux 及其他操作系统 → macOS、iOS、iPadOS 与 visionOS · **状态：** 活跃 · **类型：** QEMU 前端与虚拟机宿主

UTM 以原生应用封装 QEMU 与 Apple Virtualization 框架。它支持 30 多种处理器类型，跨架构 Guest 使用 QEMU TCG，并可在 Apple silicon 上通过 Virtualization.framework 启动 macOS Guest。在 iOS 上，JIT 需要越狱或特定绕过方法；UTM SE 使用解释器，速度较慢，但可在未修改设备上侧载。 App Store 的 UTM SE 使用解释执行，能模拟 DOS 等较旧系统；它运行的是来宾系统，不是原生运行 PC 游戏。

[源码](https://github.com/utmapp/UTM) · [官网](https://getutm.app/) · [UTM SE App Store](https://apps.apple.com/us/app/utm-se-retro-pc-emulator/id1564628856)

<a name="ps5-linux"></a>

#### ps5-linux-loader

**路线：** Linux → 固件 3.00–13.60 的 PlayStation 5 Phat、Slim 与 Pro · **状态：** 活跃 · **类型：** Hypervisor 漏洞与 Linux 引导器

ps5-linux 利用已修补的 hypervisor 漏洞，在 PS5 上启动自定义 Linux 镜像，把主机变成拥有八核十六线程并可访问 GPU 的 Linux PC。它支持 USB 与 M.2 安装，可运行 Steam 游戏与模拟器。它需要特定固件的已破解主机，不能降级，并会牺牲 PSN 访问。项目负责人在 2026 年离开了该社区，因此长期支持存在不确定性。

[源码](https://github.com/ps5-linux/ps5-linux-loader)

#### vphone-aio

**路线：** iOS 26.1 虚拟 iPhone → Apple silicon macOS · **状态：** 实验性 · **类型：** vphone-cli 一体化配置封装

vphone-aio 自动解包、构建并启动预配置的 vphone-cli 环境，其中包含已越狱并安装 bootstrap 的 iOS 26.1 Guest，随后提供 SSH 与 VNC 连接。底层 vphone-cli 使用 Apple 的 Virtualization.framework 与 PCC 研究虚拟机；这是全系统研究路线，不保证任意 IPA 都能运行。随附配置需要 Xcode 及命令行依赖，要求关闭 SIP 与 AMFI 保护，并建议预留超过 128 GB 空间。作者建议使用当前的 vphone-cli 以获得更新与支持。本条目记录工具路线，使用随附系统镜像前应确认相应权利。

[源码](https://github.com/34306/vphone-aio) · [上游 vphone-cli](https://github.com/Lakr233/vphone-cli)

#### SteamOSforAlioth

**路线：** SteamOS（ARM64）→ Redmi K40 / POCO F3（alioth，Snapdragon 870），替换 Android · **状态：** 实验性 · **类型：** 设备移植

SteamOSforAlioth 在 2021 年的 Redmi K40 / POCO F3 上启动 Valve 的 ARM64 SteamOS，使用 Linux 7.2.8 主线内核、Mesa Turnip 驱动的 Adreno 650，并通过 FEX 与 Proton 11 ARM64 运行 x86 游戏。Game Mode、触摸、扬声器、Wi-Fi 与蓝牙、控制器、电池、充电与 USB-C 主机模式可用；麦克风、摄像头、NFC、FM 与红外不可用，Android 双启动不在范围内。安装会清空 userdata 分区并导致 Android 无法启动。项目不提供预构建镜像，必须使用自己手机的固件构建。它是单设备的个人移植，而非受支持的发行版。

[源码](https://github.com/ShouChenICU/SteamOSforAlioth)

#### krun-gaming

**路线：** Steam Windows 游戏 → Apple 芯片 Mac · **状态：** 见项目说明 · **类型：** Linux 游戏虚拟机

在本地 Linux 微型虚拟机运行 Steam 和 Proton；上游已在 M1 Pro 实测《放逐之城》。

[来源](https://michaellocher.github.io/krun-gaming/) · [来源](https://github.com/michaellocher/krun-gaming)

#### VirtualBox

**路线：** x86/x64 Guest → Windows、Linux 与 Intel macOS；Arm Guest → Apple silicon macOS 与 Windows on Arm（7.2+） · **状态：** 成熟 · **类型：** Hypervisor

VirtualBox 是通用桌面 hypervisor。7.2 版本新增 Apple silicon macOS 与 Windows on Arm 作为宿主，并支持 Windows 11 Arm Guest。它并不官方支持在 Arm 宿主上模拟 x86 Guest；那种场景应使用 UTM 或 QEMU。图形加速与 Guest Additions 因宿主和 Guest 组合而异。

[官网](https://www.virtualbox.org/) · [7.2 公告](https://blogs.oracle.com/virtualization/oracle-virtualbox-72)

#### Parallels Desktop

**路线：** Windows 11 Arm、Linux 与 macOS Guest → Apple silicon 与 Intel Mac 上的 macOS · **状态：** 专有 · **类型：** 桌面 Hypervisor

Parallels Desktop 在 Apple silicon 上运行 Windows 11 Arm（已获 Microsoft 授权），在 Intel Mac 上运行 Windows 11 x64。在 Apple silicon 上，x86/x64 Windows 应用通过 Windows 内置的 Prism 模拟在 Arm 虚拟机内运行；Parallels Desktop 26 还提供部分 x86_64 虚拟机的预览版模拟。它提供深度 macOS 集成与引导式 Windows 安装器。它是商业软件，嵌套虚拟化、驱动与反作弊可能不可用。

[官网](https://www.parallels.com/products/desktop/) · [系统要求](https://kb.parallels.com/en/124223)

#### VMware Fusion

**路线：** Windows 11 Arm 与 Arm Linux Guest → Apple silicon 上的 macOS；x86/x64 Guest → Intel Mac · **状态：** 专有（个人与商业使用免费） · **类型：** 桌面 Hypervisor

VMware Fusion Pro 在 Apple silicon 上运行 Arm Guest，在 Intel Mac 上运行 x86/x64 Guest。它无法在 Apple silicon 的虚拟机中运行 x86 操作系统；Windows 11 Arm 可通过 Prism 运行 x86/x64 应用。Broadcom 现已允许 Fusion Pro 在个人、商业与教育场景免费使用，但下载需要 Broadcom 账号。图形加速与 Guest 集成因配置而异。

[官网](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion) · [Apple silicon 说明](https://knowledge.broadcom.com/external/article/315602)

#### SteamOS

**路线：** SteamOS 作为 Windows/Linux 游戏与模拟器宿主；SteamOS 作为 x86 虚拟机 Guest · **状态：** 活跃 · **类型：** Linux 游戏操作系统

SteamOS 3 是 Valve 面向 Steam Deck、Steam Machine 以及 AMD 掌机与台式机的 Arch Linux 发行版。作为宿主，它通过 Proton 运行 Windows 游戏、原生运行 Linux 游戏与模拟器；作为 Guest，它可以安装到 x86 宿主上的 QEMU/KVM、VirtualBox 或 VMware 中。SteamOS 3.9 改进了虚拟机 Guest 的 virtio-gpu 与 venus 图形加速支持，但 Valve 并不提供通用虚拟机镜像。官方安装面向 AMD 硬件，Intel 与 NVIDIA 支持仍在开发中。

[官网](https://store.steampowered.com/steamos/) · [安装 FAQ](https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227) · [SteamOS 3.9 说明](https://steamcommunity.com/games/1675200/announcements/detail/687519694976975288)

#### Apple Virtualization (Linux)

**路线：** Linux arm64 及 Linux x86-64 程序 → Apple 芯片 Mac · **状态：** 见项目说明 · **类型：** 本地 Linux 虚拟机

可启动 Arm Linux 客机，并在客机中翻译 x86-64 用户程序。没有具体游戏或图形接口的验证。

[来源](https://developer.apple.com/documentation/virtualization/running-intel-binaries-in-linux-vms)

### 浏览器与 WebAssembly

#### wasmtime

**路线：** WebAssembly 模块 → Windows、Linux 与 macOS；可嵌入应用 · **状态：** 成熟 · **类型：** WebAssembly 运行时

Wasmtime 是 Bytecode Alliance 提供的高速、安全、符合标准的 WebAssembly 运行时。它支持 WASI，可在浏览器之外运行 Wasm 工作负载，或嵌入宿主应用。它运行的是 WebAssembly，而不是直接运行 x86 或操作系统二进制；你需要一个编译到 Wasm 的 Guest，或像 v86 这样编译到 Wasm 的运行时。

[源码](https://github.com/bytecodealliance/wasmtime) · [官网](https://wasmtime.dev/)

#### wasmdroid

**路线：** Android 15、16、17 与 arm64 APK → Web 浏览器 · **状态：** 活跃 · **类型：** WebAssembly Linux 内核与 arm64 即时翻译

wasmdroid 在本地浏览器标签页启动 LineageOS，可直接导入 APK。unkernel 将 Linux 内核编译为 WebAssembly，并将 arm64 用户态代码即时翻译为 WebAssembly；OpenGL ES 通过 virgl 转到 WebGL 2。首次启动前需下载约 400 MB，来宾系统使用约 2 GB 内存（不含浏览器开销）。仅支持 arm64 应用，项目目前不支持 iPhone 或 iPad。

[源码](https://github.com/Aditya1404Sal/wasmdroid) · [官网](https://wasmdroid.dev/)

#### v86

**路线：** x86 PC 操作系统 → Web 浏览器 · **状态：** 活跃 · **类型：** x86 到 WebAssembly 的 JIT

v86 在浏览器中模拟兼容 x86 的 CPU 与 PC 硬件。它可以启动 32 位 Linux 发行版、DOS、Windows 1.01 到 2000、Android-x86 及其他 x86 系统。它是完整的 PC 模拟器，而不是 Linux ABI 层。它不支持 64 位内核，性能一般，也没有 GPU 直通。

[源码](https://github.com/copy/v86) · [演示](https://copy.sh/v86/)

#### wxa-runner

**历史路线：** 微信小程序项目与编译产物 → Chrome · **状态：** 已下线 · **类型：** 使用微信官方基础库的浏览器运行时

wxa-runner 曾在 Chrome 中运行微信小程序。维护者于 2026 年 11 月停止提供代码、文档和 npm 包。此条目仅作历史记录。

[维护者下线公告](https://github.com/open-wxa/wxa-runner/blob/main/README.md)

<a name="cheerpx"></a>

#### cheerpx-meta

**路线：** 32 位 x86 Linux 二进制与发行版 → Web 浏览器 · **状态：** 专有 · **类型：** WebAssembly 中的 x86 虚拟化

CheerpX 在 WebAssembly 沙箱中运行未修改的 x86 Linux 二进制，实现 Linux 系统调用，并可启动完整发行版。它面向浏览器中安全执行不可信代码。它只支持 32 位 x86，不提供 3D 加速，商业使用需要许可证。

[源码](https://github.com/leaningtech/cheerpx-meta) · [官网](https://leaningtech.com/cheerpx/)

#### JSLinux

**路线：** x86/x86-64 与 RISC-V Linux、Windows 2000、FreeDOS → Web 浏览器 · **状态：** 活跃 · **类型：** 浏览器 PC 模拟器

JSLinux 是 Fabrice Bellard 的浏览器内模拟系统合集。它包括支持 AVX-512 与 APX 的 x86_64 Alpine Linux、带图形环境的 32 位 Alpine、Windows 2000、FreeDOS 与 RISC-V Linux 镜像。它是技术演示与轻量沙箱，不是通用桌面替代品。

[官网](https://bellard.org/jslinux/)

### 游戏主机与电脑模拟器

#### pcsx2

**路线：** PlayStation 2 → Windows、Linux 与 macOS · **状态：** 成熟 · **类型：** 主机模拟器

PCSX2 已有 20 多年开发历史，能以全速运行大多数 PS2 游戏，兼容性数据库测试了 2,500 多款作品。它需要 PS2 BIOS 转储，并提供 Vulkan、Direct3D 12 与 OpenGL 后端。通常需要逐游戏设置；安装前请查看当前 macOS 要求。

[源码](https://github.com/PCSX2/pcsx2) · [官网](https://pcsx2.net/) · [兼容性](https://pcsx2.net/compat/)

#### RetroArch

**路线：** 多种经典主机与电脑 → Windows、Linux、macOS、Android、iOS、Switch、PS5 自制系统等 · **状态：** 成熟 · **类型：** libretro 前端

RetroArch 是 libretro API 的主要前端，拥有 NES、SNES、GB/GBC/GBA、DS、N64、PlayStation、PS2、PSP、街机、DOS 等核心。它提供着色器、联机、倒带与统一的控制器界面。核心质量参差不齐，部分核心需要 BIOS/固件，iOS App Store 版本受 JIT 规则限制。PS5 移植是 alpha 自制项目。 App Store 的 iPhone/iPad 版另有核心清单，没有列出 PS2、3DS、GameCube、Wii 或 Dreamcast。

[源码](https://github.com/libretro/RetroArch) · [官网](https://www.retroarch.com/) · [核心](https://docs.libretro.com/) · [iPhone / iPad 核心列表](https://apps.apple.com/us/app/retroarch/id6499539433)

#### rpcs3

**路线：** PlayStation 3 → Windows、Linux、macOS 与 FreeBSD · **状态：** 成熟 · **类型：** 主机模拟器与调试器

RPCS3 是领先的开源 PS3 模拟器，带有 PPU 与 SPU 重编译器以及 Vulkan 渲染器。它对 CPU 要求较高，兼容性因作品而异，但兼容性列表非常庞大。它需要 PS3 固件与合法获取的游戏转储。

[源码](https://github.com/RPCS3/rpcs3) · [官网](https://rpcs3.net/)

#### ppsspp

**路线：** PlayStation Portable → Windows、macOS、Linux、Android 与 iOS · **状态：** 成熟 · **类型：** 主机模拟器

PPSSPP 是高级 PSP 模拟器，不需要 BIOS。它支持 Vulkan、OpenGL 与 Direct3D 11，并有官方 Arm64 Windows 构建。大多数作品兼容性良好，项目维护社区兼容性数据库。iOS 构建受 JIT 与 App Store 规则限制。

[源码](https://github.com/hrydgard/ppsspp) · [官网](https://www.ppsspp.org/) · [兼容性](https://report.ppsspp.org/games) · [官方 iOS 下载](https://www.ppsspp.org/download/)

#### shadPS4

**路线：** PlayStation 4 → Windows、Linux 与 Apple silicon macOS · **状态：** 活跃 · **类型：** 主机模拟器

shadPS4 是一个用 C++ 编写的早期 PS4 模拟器。它执行 PS4 的 x86-64 代码，并使用 Vulkan 渲染，配有社区兼容性列表。许多游戏仍无法启动或正确渲染。macOS 构建需要 macOS 26.0 或更高，且不支持 Intel Mac。

[源码](https://github.com/shadps4-emu/shadPS4) · [兼容性](https://github.com/shadps4-compatibility/shadps4-game-compatibility)

#### dolphin

**路线：** GameCube 与 Wii → Windows、Linux、macOS 与较新 Android · **状态：** 成熟 · **类型：** 主机模拟器

Dolphin 模拟 GameCube 与 Wii，带有 x86-64 与 Arm64 JIT 重编译器，支持 Direct3D 11/12、OpenGL、Vulkan 与 Metal 后端。它是最成熟的主机模拟器之一，并提供更高分辨率、宽屏等增强。Android 性能高度依赖 GPU 驱动；没有官方 iOS 构建。

[源码](https://github.com/dolphin-emu/dolphin) · [官网](https://dolphin-emu.org/)

#### duckstation

**路线：** PlayStation 1 → Windows、Linux 与 macOS · **状态：** 活跃 · **类型：** 主机模拟器

DuckStation 是注重准确性、速度与现代前端的 PS1 模拟器。它带有面向 x86-64、Arm 与 RISC-V 的 CPU 重编译器，支持 Direct3D 11/12、OpenGL、Vulkan 与 Metal 硬件渲染，以及分辨率提升、PGXP 与即时存档。它需要 PS1 或 PS2 BIOS 镜像。它不能运行 PS2 游戏；后者应使用 PCSX2 或 NetherSX2。

[源码](https://github.com/stenzek/duckstation)

#### Cemu

**路线：** Wii U → Windows、Linux 与 macOS（实验性） · **状态：** 活跃 · **类型：** 主机模拟器

Cemu 模拟 Wii U，支持 Vulkan 与 OpenGL 渲染。原生 macOS 构建仍是实验性的，已知在 Apple silicon 上因 MoltenVK 与 Rosetta 存在性能问题。它需要合法转储的游戏文件与密钥，在线功能不是优先事项。

[源码](https://github.com/cemu-project/Cemu) · [官网](https://cemu.info/)

#### mgba

**路线：** Game Boy、Game Boy Color 与 Game Boy Advance → Windows、macOS、Linux、Android、Switch、3DS、Vita、Wii，以及通过 RetroArch 到 PS5 · **状态：** 成熟 · **类型：** 主机模拟器

mGBA 是精确的 GBA 模拟器，也支持 GB 与 GBC 游戏。它提供联机线、实时时钟、太阳能传感器、Game Boy Camera/Printer、e-Reader、Lua 脚本与 GDB 调试。少数 mapper 仅部分支持。它是 RetroArch 推荐的 GBA 核心，也是 GBA 游戏进入 Switch 与 PS5 的方式。

[源码](https://github.com/mgba-emu/mgba) · [官网](https://mgba.io/) · [下载](https://mgba.io/downloads.html)

#### azahar

**路线：** Nintendo 3DS → Windows、Linux、macOS 与 Android · **状态：** 活跃 · **类型：** 主机模拟器

Azahar 是 Citra 的社区延续，模拟 Nintendo 3DS，并提供更高分辨率、现代控制器与即时存档。它提供 Windows、Linux、macOS（universal、Arm64 与 x86-64 构建）与 Android 版本。它需要 3DS 游戏转储，部分场景需要系统文件。兼容性因作品而异，且与任天堂无关。

[源码](https://github.com/azahar-emu/azahar) · [官网](https://azahar-emu.org/)

#### Provenance

**路线：** 多种经典主机和家用电脑 → iPhone / iPad · **状态：** 活跃 · **类型：** 多平台模拟器

iPhone 和 iPad 的 App Store 页面列出了支持的系统。运行效果及固件要求随核心、设备和版本变化；不可用一个苹果平台的结果推断另一个。

[源码](https://github.com/Provenance-Emu/Provenance) · [App Store 系统列表](https://apps.apple.com/us/app/provenance-app/id1596862805) · [系统说明](https://provenance-emu.com/systems/)

#### sharpemu

**路线：** PlayStation 5 → Windows、Linux · **状态：** 活跃 · **类型：** PS5 模拟器

实验性 C# PS5 模拟器，Windows 与 Linux 使用 Vulkan。上游有实验性 PS4 向下兼容模式，暂无广泛可玩结论。独立 Mac 分支使用不同的图形后端，聚焦 PS5。

[源码](https://github.com/sharpemu/sharpemu) · [兼容性](https://sharpemu.app/compatibility/)

#### Vita3K

**路线：** PlayStation Vita → Windows、Linux、macOS 与 Android · **状态：** 活跃 · **类型：** 主机模拟器

Vita3K 是实验性 PS Vita 模拟器，可运行大多数自制程序与许多商业游戏。它支持 Windows、Linux、macOS 与 Android，并维护自制与商业兼容性列表。它需要 Vita 固件与合法获取的游戏转储。性能与兼容性因作品和 GPU 差异很大。

[源码](https://github.com/Vita3K/Vita3K) · [官网](https://vita3k.org/)

#### xemu

**路线：** 初代 Xbox → Windows、Linux 与 macOS · **状态：** 活跃 · **类型：** 主机模拟器

xemu 模拟初代 Xbox，包括其 NVIDIA GPU 与 Pentium III CPU。它需要 Xbox BIOS/MCPX 启动 ROM 与游戏转储，支持 Vulkan 与 OpenGL 渲染。它不能运行 Xbox 360 软件；后者应使用 Xenia 或基于 XenonRecomp 的移植。

[源码](https://github.com/xemu-project/xemu) · [官网](https://xemu.app/)

#### dosbox-x

**路线：** DOS、Windows 3.x/9x/ME 与 NEC PC-98 软件 → Windows、Linux 与 macOS · **状态：** 活跃 · **类型：** PC 模拟器

DOSBox-X 是 DOSBox 的分支，侧重精确模拟与可配置性。它运行 DOS 游戏与应用、Windows 3.x/9x/ME、DOS/V 与 PC-98 软件，并暴露大量硬件与配置选项。它不是通用 Windows 应用运行器，精确模拟也很吃 CPU。

[源码](https://github.com/joncampbell123/dosbox-x) · [官网](https://dosbox-x.com/)

#### flycast

**路线：** Sega Dreamcast、Naomi、Naomi 2 与 Atomiswave → Windows、Linux、macOS、Android、Switch 与 Xbox · **状态：** 活跃 · **类型：** 主机模拟器

Flycast 是源自 reicast 的多平台 Dreamcast 与街机模拟器，支持 Dreamcast、Naomi、Naomi 2 与 Atomiswave，并按平台提供 Vulkan、OpenGL 或 Direct3D 后端。它可在 Windows、Linux、macOS、Android、Switch 与 Xbox 上运行。它需要游戏转储，部分街机作品还需要 BIOS 文件。

[源码](https://github.com/flyinghead/flycast) · [构建](https://flyinghead.github.io/flycast-builds/)

<a name="play"></a>

#### Play-

**路线：** 部分 PlayStation 2 游戏 → iOS/iPadOS 和桌面版 · **状态：** 活跃 · **类型：** PlayStation 2 模拟器

除桌面版外，Play! 提供面向 iPhone、iPad 的非 App Store 构建。手机版依赖 JIT，能否运行取决于系统、设备和游戏；App Store 版 RetroArch 没列出 PS2。

[官方下载](https://purei.org/downloads.php) · [源码](https://github.com/jpd002/Play-)

#### KytyPS5

**路线：** PlayStation 5 → Windows 与 Linux；macOS 通过 Rosetta 2 与 MoltenVK 实验性支持 · **状态：** 活跃 · **类型：** PS5 翻译层

KytyPS5 是免费开源的 PS5 翻译层，源自 Kyty。它执行原生 PS5 代码并以 Vulkan 1.3 为目标，主要平台是 Windows 与 Linux。部分 2D 与 Unreal/Unity 作品可以进入菜单或游戏，但大多数作品运行不佳。macOS 构建为 x86-64，在 Apple silicon 上通过 Rosetta 2 运行。

[源码](https://github.com/KytyPS5/KytyPS5) · [官网](https://kytyps5.github.io/)

#### melonDS

**路线：** Nintendo DS → Windows、Linux、macOS 与 Android · **状态：** 活跃 · **类型：** 主机模拟器

melonDS 模拟 Nintendo DS 与 DSi，带有 OpenGL 渲染器，支持直接启动游戏或固件启动。固件启动需要从原版 DS 或 DS Lite 转储的 BIOS/固件；DSi 与 3DS 固件转储只适合直接启动。部分 DSi 特性与 Wi-Fi 行为仍不完整。

[源码](https://github.com/melonDS-emu/melonDS) · [官网](https://melonds.kuribo64.net/)

#### Delta

**路线：** NES、SNES、N64、GB/GBC、GBA、DS 与 Genesis → iOS 与 iPadOS · **状态：** 活跃 · **类型：** 多系统模拟器前端

Delta 是面向未越狱 iOS/iPadOS 的多系统模拟器，提供原生界面、控制器支持、即时存档、金手指、快进与 Delta Sync。它集成成熟核心：Nestopia、Snes9x、mupen64plus、Gambatte、visualboyadvance-m、melonDS 与 Genesis Plus GX（Genesis 支持为 beta）。它通过 AltStore 与部分地区的 App Store 分发。它需要你自己的游戏转储。

[源码](https://github.com/rileytestut/Delta) · [官网](https://deltaemulator.com/) · [App Store](https://apps.apple.com/us/app/delta-game-emulator/id1048524688)

<a name="ps5-retroarch"></a>

#### PS5_RetroArch

**路线：** GBA、DS、PS1、PS2、PSP 及其他经典系统 → 已破解 PlayStation 5 · **状态：** 活跃 · **类型：** 原生 RetroArch 自制应用

PS5 RetroArch 是面向已破解 PS5 的原生 RetroArch 自制应用，带原生 Vulkan 渲染、十五个发布核心与本地 WebUI。核心列表包括用于 Game Boy/GBC/GBA 的 mGBA 与用于 PlayStation 2 的 LRPS2。它是 alpha 版本，需要破解及自己的内容/BIOS/固件，不能运行 PS5 游戏。

[源码](https://github.com/mihawk-99/PS5_RetroArch) · [镜像](https://github.com/SocialMDev/ps5_retroarch)

#### sharpemu-mac

**路线：** PlayStation 5 → macOS · **状态：** 活跃 · **类型：** 直连 Metal 的 PS5 模拟器

实验性 PS5 Mac 分支，图形直连 Metal V2（不经 Vulkan 或 MoltenVK），Apple 芯片通过 Rosetta 2 运行 x86-64 版。该分支不支持 PS4。

[源码](https://github.com/sharpemu/sharpemu-mac)

#### MAME4iOS

**路线：** 受支持的街机硬件及游戏 → iPhone / iPad · **状态：** 活跃 · **类型：** 街机模拟器

这是有独立 iOS 和 iPadOS 构建的 MAME 移植。游戏文件需对应所用的 MAME 版本；Apple TV 的运行结果不能作为 iPhone 的兼容依据。

[官网](https://mame4ios.app/) · [源码](https://github.com/yoshisuga/MAME4iOS) · [发行版](https://github.com/yoshisuga/MAME4iOS/releases)

#### NetherSX2-classic

**路线：** PlayStation 2 → Arm Android · **状态：** 活跃 · **类型：** Android 模拟器构建

NetherSX2-classic 是 AetherSX2（本身基于 PCSX2）面向 Android 的社区延续。它修复 RetroAchievements 通知、更新游戏数据库与控制器支持、加入宽屏补丁，并重新签名 APK 以防 Play Store 更新覆盖。它需要 PS2 BIOS 与游戏转储。它属于补丁构建而非上游模拟器，兼容性取决于设备 GPU 与驱动。

[源码](https://github.com/Trixarian/NetherSX2-classic)

#### xenia

**路线：** Xbox 360 → Windows 与 Linux · **状态：** 实验性 · **类型：** 主机模拟器

Xenia 是实验性 Xbox 360 模拟器，提供 Windows 与 Linux 构建。它可以运行不少零售游戏，并维护公开兼容性列表，但兼容性与性能差异很大。它需要合法获取的游戏转储，部分场景需要 Xbox 360 系统文件。它不能运行初代 Xbox 游戏；后者应使用 xemu。

[源码](https://github.com/xenia-project/xenia) · [官网](https://xenia.jp/)

<a name="dolphinios"></a>

#### dolphin-ios

**路线：** GameCube / Wii → 兼容的 iPhone / iPad（依赖 JIT 的测试版） · **状态：** 实验性 · **类型：** 基于 Dolphin 的主机模拟器

iOS 和 iPadOS 的 GameCube、Wii 模拟器，和桌面 Dolphin 是两个项目。运行依赖受支持的系统和设备组合提供 JIT；不同游戏的兼容性和性能不一。

[项目](https://dolphinios.oatmealdome.me/about) · [官方测试版](https://github.com/OatmealDome/dolphin-ios/releases)

[源码](https://github.com/OatmealDome/dolphin-ios)

#### OpenEmu

**路线：** 经典主机及掌机 → macOS · **状态：** 见项目说明 · **类型：** 多系统模拟器

在 Mac 游戏库中管理和运行经典主机及掌机游戏，每种机型使用相应的模拟核心。

[来源](https://github.com/OpenEmu/OpenEmu/wiki#supported-systems) · [来源](https://github.com/OpenEmu/OpenEmu)

#### Folium

**路线：** 部分任天堂和世嘉主机、WonderSwan、ColecoVision、PS1 → iPhone / iPad · **状态：** 活跃 · **类型：** 多平台模拟器

App Store 版列出 3DS、DS、Game Boy 系列、NES、SNES、Genesis、WonderSwan、ColecoVision 和 PS1。尤其是 3DS，支持的平台不等于每款游戏都能在所有机型流畅运行。

[App Store](https://apps.apple.com/us/app/folium/id6498623389)

#### iFly

**路线：** Dreamcast 及部分 NAOMI / Atomiswave 游戏 → iPhone / iPad（测试版） · **状态：** 实验性 · **类型：** 基于 Flycast 的主机和街机模拟器

iFly 是 Provenance 团队基于 Flycast 做的独立苹果平台移植，开发者在 App Store 之外提供 iOS 测试或独立版本。它不能证明 Flycast 上游仍发行 iOS 版，也不据此列入 Naomi 2。

[官网](https://ifly-emu.com/) · [开发者说明](https://provenance-emu.com/blog/2026/10/14/october-update-icube-and-ifly-on-testflight-provenance-3.4-and-a-virtual-jaguar-desktop-app/)

#### Ryujinx

**路线：** Nintendo Switch 1 → Windows、Linux 与 macOS · **状态：** 遗留（社区分支活跃） · **类型：** 主机模拟器

Ryujinx 是以准确性著称的 C# Nintendo Switch 模拟器。原项目于 2024 年 10 月停止；Ryubing 社区分支在 `git.ryujinx.app` 继续开发，支持 Vulkan、OpenGL 与 Metal（通过 MoltenVK），兼容性列表测试了约 4,300 款作品。它需要从自己的主机转储的 Switch 固件与密钥。没有官方 Android 构建。

[官网](https://ryujinx.app/) · [源码（Ryubing 分支）](https://git.ryujinx.app/projects/Ryubing)

#### Eden

**路线：** Nintendo Switch 1 → Windows、Linux、macOS 与 Android · **状态：** 活跃 · **类型：** 主机模拟器

Eden 是源自 Yuzu 的社区 Switch 模拟器。在任天堂 DMCA 下架使项目离开 GitHub 后，它在自己的 Forgejo 实例上开发，提供 Vulkan 渲染与 Android 构建。它需要固件与密钥，兼容性因作品而异，没有 iOS 构建。

[官网](https://eden-emu.dev/) · [源码](https://git.eden-emu.dev/eden-emu/eden)

#### ProsperoEden

**路线：** Nintendo Switch 1 游戏 → 已破解 PlayStation 5 · **状态：** 实验性 · **类型：** Eden 模拟器的 PS5 移植

ProsperoEden 是 Eden 的非官方 PS5 移植，以原生 PS5 自制应用形式打包。它使用运行在 PS5 Mesa/RADV 移植上的 Vulkan 渲染器，需要破解以及自己的固件、密钥与游戏文件。早期报告显示较轻的作品约 40 FPS，而较重的作品很吃力。它是 alpha 软件，不能使用 PSN。

[源码](https://github.com/Swordpdf/ProsperoEden)

#### Lakka

**路线：** RetroArch/Linux → Nintendo Switch 1（Switchroot L4T Lakka beta）、PC 与单板计算机 · **状态：** 活跃 · **类型：** 基于 RetroArch 的 Linux 发行版

Lakka 是围绕 RetroArch 构建的轻量 LibreELEC 发行版。在 Switch 1 上，它通过 Switchroot 与 hekate 安装在未打补丁的主机上，是把主机变成 RetroArch 宿主的方式之一。Switchroot 还提供 Android、L4T Ubuntu 与 L4T Fedora。这些路线属于社区项目：需要未打补丁的主机，可能不稳定，且不受任天堂支持。

[官网](https://www.lakka.tv/) · [Switch 指南](https://www.lakka.tv/doc/Nintendo-Switch/) · [Switchroot FAQ](https://wiki.switchroot.org/wiki/faq)

### 游戏引擎重实现

#### openmw

**路线：** The Elder Scrolls III: Morrowind → Windows、macOS 与 Linux · **状态：** 成熟 · **类型：** 游戏引擎重实现

OpenMW 是 Morrowind 引擎的开源重实现。它加载原版游戏数据，增加改进的图形与界面，并支持 Mod，但由于 OpenMW 的脚本编译器比原版更严格，Mod 兼容性并不完美。它需要合法的 Morrowind 安装，且不支持 32 位平台。

[源码](https://github.com/OpenMW/openmw) · [官网](https://openmw.org/)

#### scummvm

**路线：** 经典冒险游戏与受支持的引擎 → Windows、macOS、Linux、Android、iOS 与主机 · **状态：** 成熟 · **类型：** 游戏引擎重实现

ScummVM 重实现了数百款冒险游戏的引擎，包括 SCUMM、Sierra 及其他经典引擎，并运行原始游戏数据。它不是模拟器，也不包含游戏。兼容性按作品跟踪，只有受支持的游戏才能运行。

[源码](https://github.com/scummvm/scummvm) · [官网](https://www.scummvm.org/) · [兼容性](https://www.scummvm.org/compatibility/) · [App Store](https://apps.apple.com/us/app/scummvm/id6446184412)

### 静态重编译与原生移植

#### nxnative

**路线：** 已测 Nintendo Switch 1 游戏 → Apple 芯片 Mac、iPhone 和 iPad；已测 Switch 2 游戏 → Mac · **状态：** 活跃 · **类型：** 原生移植工具链

nxnative 可在 Apple 芯片设备上原生运行部分 Switch 游戏。上游分别记录 Switch 初代游戏及 Switch 2 的 Mac 实测，后者包括《咚奇刚 蕉力全开》。有些只测了开场，例如《最终幻想 VII 重生》测至第 0 区。iPhone 和 iPad 请按游戏及设备核对。

[源码](https://github.com/seedds/nxnative) · [实测游戏](https://github.com/seedds/nxnative#games)

#### MacNativeGames

**路线：** 部分 Nintendo Switch 1 游戏与 Switch 2 游戏→ Apple 芯片 Mac；《旷野之息》1.6 和《王国之泪》→ iPhone/iPad · **状态：** 活跃 · **类型：** 原生移植构建器

MacNativeGames 支持在 Apple 芯片 Mac 上原生运行《旷野之息》1.6.0/1.9.0、《王国之泪》1.0.0/1.2.1/1.4.3，以及早期移植的《超级马力欧 奥德赛》。Switch 2《时之笛》在 M4 Mac 上测到科奇里森林和村庄并确认存档可读，尚未验证通关。Mac 构建面向 macOS 26 或更新版本。 另有 Switch 2《咚奇刚 蕉力全开》初期游玩和《宝可梦 Pokopia》开场等 Mac 实验记录。

[源码](https://github.com/ly05010419/MacNativeGames) · [《时之笛》Mac 实测](https://github.com/ly05010419/MacNativeGames/blob/main/games/oot/README.md) · [Switch 2 实验记录](https://github.com/ly05010419/MacNativeGames/blob/main/README.md#switch-2-games-experimental)

#### NX2Apple

**路线：** 已测 Nintendo Switch 1 与 Switch 2 游戏 → Apple 芯片 Mac 原生应用；部分作品 → iPhone/iPad · **状态：** 活跃 · **类型：** 原生移植构建器（nxnative 分支）

NX2Apple 为 nxnative 提供 Mac 图形构建器和启动器。兼容表记录了实际 Mac 游玩，包括 Switch 初代《黑帝斯 II》，以及 Switch 2 版《王国之泪》的开场与首次存档。有配置不等于实测可玩，手机和平板结果单独记录。 Switch 2《咚奇刚 蕉力全开》另有 iPhone 和 iPad 游玩记录；《火焰之纹章 万紫千红》有 iPhone 记录。

[源码](https://github.com/LNPANDY/NX2Apple) · [游戏兼容表](https://github.com/LNPANDY/NX2Apple/blob/main/GAMES.md)

#### S2Arm

**路线：** Nintendo Switch 1 游戏（AArch64）→ Apple silicon Mac 与 iPhone/iPad 原生应用；Switch 2《时之笛》与《咚奇刚 蕉力全开》→ iPhone · **状态：** 活跃 · **类型：** 原生移植构建器与运行时

S2Arm 在构建时将游戏代码重写为 ARM64，把图形直接翻译为 Metal，并提供原生系统服务，多个游戏共用一个应用。它面向 macOS 15+ 的 Apple silicon Mac，以及搭载 A14/M1 或更新芯片、运行 iOS/iPadOS 18+ 的 iPhone/iPad。Mac 启动器可本地构建并运行游戏；Windows 启动器用于构建 iPhone/iPad 游戏，但上游尚未端到端验证 Windows 到设备的签名安装流程。Android 与 HarmonyOS 已公布计划，但尚不可用。你需要自己合法获取的游戏文件与密钥；在 Mac 上构建 iOS 版本还需要 Xcode 与签名。它不支持 32 位游戏或需要 36 位地址空间的游戏，部分作品仍可能无法构建或启动。上游还报告 Switch 2 版《时之笛》与《咚奇刚 蕉力全开》在 iPhone 17 Pro Max 上进入游玩画面；这只是特定游戏和设备的验证，不代表普遍支持 Switch 2 游戏。

[源码](https://github.com/jhaizhou-ops/S2Arm) · [发行版](https://github.com/jhaizhou-ops/S2Arm/releases) · [验证依据](https://github.com/jhaizhou-ops/S2Arm/blob/main/docs/validation/EVIDENCE.md)

#### SavageWindRecomp

**路线：** The Legend of Zelda: Breath of the Wild（Switch 1.8.2）→ Windows 与 Linux 原生应用 · **状态：** 活跃 · **类型：** 静态重编译移植

Savage Wind Recomp 是 Breath of the Wild（Switch 1.8.2）的进行中静态重编译项目，目标平台为 Windows/Linux 原生应用。它在本地从你自行提取的 ExeFS 与 RomFS 重编译游戏的 AArch64 代码，将 NVN 图形翻译为 Vulkan，并加入 60/120 fps、最高 4K 内部分辨率、FSR 1、键鼠与控制器等 PC 选项。目前开局与初始台地可玩，游戏其余部分尚未测试。它需要 Windows 10+（支持 AVX2）或 Linux x86-64、Vulkan 1.3、约 35 GB 可用空间，以及你自己的 1.8.2 游戏文件。项目声明其几乎全部代码、工具、逆向工程与文档均在人类指导、测试与审查下由 AI 编写；请将其视为 alpha 版本。

[源码](https://github.com/Revivedx/SavageWindRecomp)

<a name="oppo-pad-mini-macos"></a>

#### OPPO-Pad-Mini-macOS-Release

**路线：** ARM64e macOS 27.3 → OPPO Pad Mini（OPD2515，骁龙 8 Gen 5） · **状态：** 活跃 · **类型：** 裸机系统移植

项目用 UniXNU 引导和机型专用驱动在平板上直接启动 macOS，可与 Android 双启动。作者在真机展示了高刷新率 OLED、触控和手写笔。公开验证仅覆盖 OPD2515；部署需要解锁的引导程序与专用分区，项目启动包不包含完整 macOS。

[项目](https://github.com/GuangYiDing/OPPO-Pad-Mini-macOS-Release)

#### SpartanPort

**路线：** PS4 → Windows / Linux · **状态：** 活跃 · **类型：** 同架构原生移植

PS4《战神 III 重制版》的 x86-64 PC 移植，支持 Windows，另有实验性 Linux AppImage。不是 Arm 重编译器。

[源码](https://github.com/FelipePrado0/SpartanPort)

#### totk-pc-recomp

**路线：** Switch 1 → Windows, Linux · **状态：** 活跃 · **类型：** 静态重编译

《王国之泪》的 Windows 和 Linux x86-64 原生版，支持 1.1.0、1.2.1 和 1.4.3。维护者报告可玩，但仍可能出现画面错误和崩溃。

[源码](https://github.com/valentderah/totk-pc-recomp)

<a name="driveclub-native-port"></a>

#### driveclub-recomp

**路线：** PlayStation 4 → Windows, Linux, Apple 芯片 macOS (实验性) · **状态：** 活跃 · **类型：** 原生移植

v0.5.0 提供 Windows、Linux 原生构建，以及实验性的 Apple 芯片 macOS 构建。发行说明指出基础款 M1 表现较低，并省略依赖几何着色器的效果；不将各主机的运行方式都归为静态重编译。

[源码](https://github.com/OverkillLabs3/driveclub-recomp) · [发行说明](https://github.com/OverkillLabs3/driveclub-recomp/releases/tag/v0.5.0)

#### super-odyssey-pc-recomp

**路线：** Switch 1 → Windows, Linux, SteamOS, Apple 芯片 macOS (实验性) · **状态：** 活跃 · **类型：** 静态重编译

针对《超级马力欧 奥德赛》1.0.0 和 1.4.1，面向 Windows、Linux 及 Steam Deck。发布检查记录 Windows 版到达首个国度；Apple 芯片 macOS 版仍属实验。

[源码](https://github.com/Simon3Sarkis/super-odyssey-pc-recomp)

<a name="gravity-rush-2-native-port"></a>

#### GR2port

**路线：** PlayStation 4 → Windows x86-64, Linux x86-64/ARM64, macOS ARM64, Android ARM64 · **状态：** 活跃 · **类型：** 原生移植，ARM64 路径为静态重编译

Windows 和 Linux x86-64 路径通过运行时直接执行原指令；Linux、macOS 和 Android ARM64 版提前翻译，仍有少量运行时回退。各平台的执行方式并不相同。

[源码](https://github.com/junminlee2004/GR2port)

#### Bloodborne-Android

**路线：** PS4 → Android · **状态：** 活跃 · **类型：** 单作 AOT 移植

PS4《血源诅咒》1.09 的实验性 AOT 移植，面向骁龙／Adreno Android 设备。游戏运行端与重建工具分开，Mali 未获支持。

[源码](https://github.com/ducvd89/Bloodborne-Android) · [重建工具](https://github.com/ducvd89/Bloodborne-android-rebuild-tool)

#### UnleashedRecomp

**路线：** Sonic Unleashed（Xbox 360） → Windows 与 Linux · **状态：** 活跃 · **类型：** 静态重编译移植

Unleashed Recompiled 是 Xbox 360 版 Sonic Unleashed 的非官方 PC 移植，使用 XenonRecomp 与 XenosRecomp 构建。它增加了高帧率、超宽屏、性能改进与 Mod。它需要美版或欧版游戏文件；日版不受支持，且 CPU 必须支持 AVX。

[源码](https://github.com/hedge-dev/UnleashedRecomp)

<a name="xenoblade-chronicles-3-recomp"></a>

#### xc3-recomp

**路线：** Switch 1 → Windows · **状态：** 活跃 · **类型：** 静态重编译

Windows x86-64 原生版有剧情片段及战斗的游玩记录。Linux 可构建，测试环境可启动；真实 Linux GPU 和 Steam Deck 游玩未验证。

[源码](https://github.com/jmars125/xc3-recomp)

#### pcrecomp

**路线：** 旧 DOS / Windows 程序 → C 与各项目运行时 · **状态：** 活跃 · **类型：** 静态重编译工具链

将旧 DOS 和 Windows 程序静态翻译为 C 的共用工具和运行时。《红色警戒 2 重编译版》等单作移植使用这套工具；能在哪个平台运行取决于具体移植项目。

[源码](https://github.com/sp00nznet/pcrecomp)

<a name="liftoff--orbitals-pc-recomp"></a>

#### OrbitalsPCRecomp

**路线：** Switch 2 → Windows, Linux, SteamOS · **状态：** 活跃 · **类型：** 静态重编译

基于 SwitchRecomp 的《Orbitals》非官方原生移植，面向 Windows 和 Linux，含 Steam Deck。0.1.6 仍记录了部分 GPU 的渲染问题；桌面与掌机的测试范围不同。

[源码](https://github.com/Dimi-Sama/OrbitalsPCRecomp) · [发行说明](https://github.com/Dimi-Sama/OrbitalsPCRecomp/blob/main/docs/RELEASE_NOTES_v0.1.6.md)

#### N64Recomp

**路线：** Nintendo 64 二进制 → C 代码 → 任意平台的原生可执行文件 · **状态：** 活跃 · **类型：** 静态重编译器

N64Recomp 将 N64 机器码翻译为可编译到现代平台的 C 代码。它支持可重定位 overlay 与 RSP 微码，是 Zelda 64: Recompiled 的基础。它是用于制作移植的工具，而不是通用模拟器：每款游戏都需要元数据、分析，通常还需要运行时工作。

[源码](https://github.com/N64Recomp/N64Recomp)

#### CyPort

**路线：** macOS → iOS / iPadOS · **状态：** 活跃 · **类型：** 同架构兼容移植

用单作兼容层在 iPhone／iPad 上运行《赛博朋克 2077》现有 Arm64 Mac 版（指定 GOG 版本），无需 x86 转译或串流，不接收 Windows 版。

[源码](https://github.com/Thijs2004/CyPort)

<a name="batman-arkham-city-recomp"></a>

#### BatmanArkhamCityRecomp

**路线：** Windows x86/x64 → Android ARM64 · **状态：** 活跃 · **类型：** 静态重编译

将 Windows 年度版静态重编译为 Android ARM64。开发者在 Retroid Pocket 5 验证了菜单、新游戏、过场、游玩与存档，性能仍待优化。

[源码](https://github.com/Plastiquewind/BatmanArkhamCityRecomp)

#### goldenpad

**路线：** Nintendo 64 → iPhone、iPad；另有 Apple 芯片 Mac alpha · **状态：** 活跃 · **类型：** 单游戏移植

《黄金眼 007》美版的 ARM64 原生移植，使用 Metal。移动端需 iOS/iPadOS 17+；独立 Mac alpha 需要从源码构建，已能进入游玩。

[Source](https://github.com/chrissotraidis/goldenpad) · [Source](https://github.com/chrissotraidis/goldenpad/releases/tag/v0.3.0)

<a name="bloodborne-native-for-mac"></a>

#### bloodborne-mac

**路线：** PlayStation 4 → Apple 芯片 macOS · **状态：** 活跃 · **类型：** 原生移植，可选静态重编译

Apple 芯片《血源诅咒》移植，可使用 CPU AOT，默认直连 Metal，仍可选 Vulkan → MoltenVK。上游报告过实战，包括 M3 Pro 在约瑟夫卡诊所的测试。

[源码](https://github.com/bloodborne-native/bloodborne-mac) · [重编译器](https://github.com/bloodborne-native/bloodborne-recomp) · [PS4 运行层与图形](https://github.com/bloodborne-native/bloodborne-runtime)

#### PS4Recomp

**路线：** PlayStation 4 → macOS · **状态：** 活跃 · **类型：** 多游戏静态重编译工具链

面向 Apple 芯片的实验工具：PS4 x86-64 静态重编译到 ARM64，运行时无 JIT；Metal 3／4 直连，不经 MoltenVK。兼容表只验证了《如龙 0》首个任务和合集中的《德雷克船长的宝藏》等有限场景。

[源码](https://github.com/wie-project/PS4Recomp)

<a name="ipados-on-switch-oled"></a>

#### ios-on-switch-lmao

**路线：** iPadOS 26 / 27 → 仅 Nintendo Switch OLED · **状态：** 活跃 · **类型：** 裸机系统移植

在 Nintendo Switch OLED 上直接运行 iPadOS 26 和 27，不支持其他 Switch 机型。上游列出了触屏、内置屏幕和 Metal；App Store 不可用，未提供可核实的游戏帧率。

[项目源码](https://github.com/brunostjohn/ios-on-switch-lmao) · [硬件与功能支持](https://github.com/brunostjohn/ios-on-switch-lmao/blob/main/docs/what-works.mdx)

<a name="halopad"></a>

#### projectreach

**路线：** 初代 Xbox《光环》及 Windows 自定义版 → iPhone、iPad、Apple 芯片 Mac · **状态：** 活跃 · **类型：** 单游戏移植

初代 Xbox 版走 OpenCE 原生移植；Windows 自定义版 1.10 提前将 x86 转为 ARM64。未收录士官长合集或周年纪念版。

[Source](https://github.com/chrissotraidis/projectreach) · [Source](https://github.com/chrissotraidis/projectreach/releases/tag/v0.3.18)

<a name="bloodborne-mac-port-rosetta-2"></a>

#### bloodborne_mac_port

**路线：** PlayStation 4 → macOS · **状态：** 活跃 · **类型：** Rosetta 单作移植

PS4 x86-64 游戏代码通过 Rosetta 2 运行，0.5.0 起图形直连 Metal。更早版本通过 MoltenVK，与 ARM64 AOT 项目分开。

[源码](https://github.com/Wooloomooloo2/bloodborne_mac_port)

#### rise-of-the-tomb-raider-android-aot

**路线：** Windows x86-64 → Android Arm64 · **状态：** 活跃 · **类型：** 单作 AOT 移植

在设备上预先将 PC 版游戏代码编译为 Arm64，游玩时无需 JIT。作者在 Redmi Turbo 4 Pro（Adreno 825）拍摄的山峰关卡两张游玩截图，HUD 分别为 38 和 40 FPS。构建、设置及补帧状态未确认，仅为截图读数。

[源码](https://github.com/Rinto02/rise-of-the-tomb-raider-android-aot) · [发行版](https://github.com/Rinto02/rise-of-the-tomb-raider-android-aot/releases/tag/v0.2.0) · [作者实测](https://github.com/Rinto02/rise-of-the-tomb-raider-android-aot#gameplay-evidence)

<a name="red-alert-2-recomp"></a>

#### redalert2-recomp

**路线：** Windows x86/x64 → Windows, Linux, macOS · **状态：** 活跃 · **类型：** 静态重编译

基于 PCRecomp 的《红色警戒 2》和《尤里的复仇》原生移植。0.1.0 报告菜单、遭遇战与两套战役可运行，项目提供 Windows/Linux x64 和 Apple 芯片 macOS 安装程序。

[源码](https://github.com/sp00nznet/redalert2-recomp)

<a name="shadow-of-the-tomb-raider-android-aot"></a>

#### shadow-of-the-tomb-raider-android

**路线：** Windows x86-64 → Android Arm64 · **状态：** 活跃 · **类型：** 单作 AOT 移植

在设备上预先将 PC 版游戏代码编译为 Arm64，游玩时无需 JIT。作者在 Redmi Turbo 4 Pro（Adreno 825）上用发布前 CI #127 测得约 12–25 渲染 FPS。采用 1560×720、Balanced／TAA、导入的 Turnip，开启 SGSR1 和补帧；数字不含生成帧，也不代表正式版。

[源码](https://github.com/Rinto02/shadow-of-the-tomb-raider-android) · [发行版](https://github.com/Rinto02/shadow-of-the-tomb-raider-android/releases/tag/v1.2.0) · [作者实测](https://github.com/Rinto02/shadow-of-the-tomb-raider-android#readme)

#### OlympusPort

**路线：** PS4 → Nintendo Switch（自制系统） · **状态：** 作者报告可玩，开发中 · **类型：** 单作静态重编译

将 PS4《战神 III 重制版》静态重编译为 Switch 的 ARM 程序，图形走 deko3d。作者验证的版本是 CUSA01623 v1.02。与 iPhone 上的 Olympus 是两个项目。

[源码](https://github.com/KaueSantosOFC/OlympusPort) · [作者实测记录](https://github.com/KaueSantosOFC/OlympusPort/blob/1b86805dcfb0ff7d41eb990ec31681266a0678eb052818ceb31281e9601caec4/docs/switch/PENDENCIAS.md)

<a name="god-of-war-iii--daedalus-android-fork"></a>

#### gow3_android_daedalus_fork

**路线：** PS4 → Android · **状态：** 活跃 · **类型：** 单作 AOT 移植

安卓版 3.0 Bionic 分支把 PS4《战神 III 重制版》的 CPU 路线改成 Arm64 AOT，取代早期 FEX 路线，仅适用于该作。

[源码](https://github.com/erickmendes22/gow3_android_daedalus_fork)

<a name="apple-silicon-port-factory-aspf"></a>

#### apple-silicon-port-factory

**路线：** Windows x86-64 → macOS (Apple silicon) · **状态：** 活跃 · **类型：** 实验性运行时与移植工具

Arm64 运行时支持解释执行、分块 JIT 与 AOT。《心灵杀手 2》有单独的研究目标，尚不能据此认定可玩。

[源码](https://github.com/mweinbach/apple-silicon-port-factory)

#### agepad

**路线：** macOS（Steam，Apple 芯片）→ iPad · **状态：** 活跃 · **类型：** 单游戏移植

把《帝国时代 II：决定版》的 Steam macOS 版带到 iPad 本机运行。开发预览，仅在一台 M2 iPad Pro 上测试。

[Source](https://github.com/chrissotraidis/agepad) · [Source](https://github.com/chrissotraidis/agepad/releases/tag/v0.1.4)

#### Zelda64Recomp

**路线：** The Legend of Zelda: Majora's Mask（以及开发中的 Ocarina of Time） → Windows、Linux 与 macOS · **状态：** 活跃 · **类型：** 静态重编译移植

Zelda 64: Recompiled 使用 N64Recomp 将 Majora's Mask 转为原生移植，通过 RT64 渲染器带来高帧率、宽屏支持与 Mod。它需要北美版 ROM，以及支持 Direct3D 12、Vulkan 1.2 或 Metal Argument Buffers Tier 2 的 GPU。Ocarina of Time 支持仍在开发中。

[源码](https://github.com/Zelda64Recomp/Zelda64Recomp) · [官网](https://zelda64.dev/)

#### Touchable

**路线：** 部分 Nintendo Switch 1 游戏 → 在 macOS 上构建的原生 iPhone/iPad 应用 · **状态：** 活跃 · **类型：** 原生 iOS 移植框架

Touchable 将特定 Switch 游戏适配为原生 iOS/iPadOS 应用，提供 Liquid Glass 触摸控件、虚拟按键、通过 Taptic Engine 的 HD 震动、控制器支持、游戏模式与逐应用语言设置。当前支持列表包括 Hollow Knight: Silksong（已适配；菜单、游戏、存档与触摸控件可用，过场动画跳过）与 Rhythm Heaven（进行中）。它需要 iOS/iPadOS 26 或更高版本、装有完整 Xcode 的 Apple silicon Mac，以及你自己的 NSP 与密钥。它基于 d2r-mobile，不是模拟器。

[源码](https://github.com/MZhao-ouo/Touchable)

#### recomp-kit

**路线：** Windows x86（32 位） → macOS (Apple silicon) / iPad · **状态：** 活跃 · **类型：** 32 位静态重编译工具

面向 32 位 x86 Windows 游戏的静态重编译工具，运行时无需 JIT。macOS 和 iPad 路线由《上帝也疯狂：开端》的单作项目展示，不代表其他游戏可直接运行。

[源码](https://github.com/veritr1x/recomp-kit)

<a name="god-of-war-iii-remastered-for-macos"></a>

#### gow3-macos-arm64

**路线：** PS4 → macOS · **状态：** 活跃 · **类型：** 单作 AOT 移植

Apple 芯片运行 PS4《战神 III 重制版》：CPU 用 ARM64 AOT，无 JIT 或 Rosetta；图形走 shadPS4 衍生的 Vulkan 后端，经 MoltenVK 接入 Metal，可选空间 MetalFX。不适用于 PS3 原版。

[源码](https://github.com/xPXavierx/gow3-macos-arm64)

#### mina-recomp

**路线：** 《Mina the Hollower》（macOS ARM64）→ PS Vita · **状态：** 活跃 · **类型：** 静态重编译与图形 API 翻译

将游戏的 ARM64 可执行文件静态重编译为 C，用 vitaGL 把 Metal 调用映射到 OpenGL ES。作者展示过 PS Vita 真机运行。仅面向项目指定的 2026 年 10 月 Steam macOS 构建，需自备游戏并自行编译移植版。

[源码](https://github.com/HenryKun55/mina-recomp)

<a name="olympus-god-of-war-iii"></a>

#### god-of-war-3-ios

**路线：** PS4 → iPhone · **状态：** 活跃 · **类型：** 单作 JIT 移植

PS4《战神 III 重制版》通过 FEXCore x86-64 JIT 运行，图形走 shadPS4 衍生的 Vulkan 后端，经 MoltenVK 接入 Metal。作者报告在 iPhone 17 进入实战并打到波塞冬，未验证 iPad。

[源码](https://github.com/MohinShaikh5689/god-of-war-3-ios)

#### populous-recomp

**路线：** Windows x86（32 位） → macOS (Apple silicon) / iPad · **状态：** 活跃 · **类型：** 单作静态重编译

基于 recomp-kit 将《上帝也疯狂：开端》原生移植到 macOS 和 iPad，使用 Metal 渲染并支持触屏。

[源码](https://github.com/veritr1x/populous-recomp)

<a name="ps4-native"></a>

#### ps4-native-mac

**路线：** PlayStation 4 → Apple 芯片 macOS · **状态：** 活跃 · **类型：** ARM64 静态重编译与 Metal 渲染

基于 PS4Recomp 的早期 Apple 芯片 Mac 应用，CPU 静态重编译为 ARM64，图形直连 Metal 3／4。M1 起，macOS 26+；上游在 Metal 3 验证过《最后生还者 重制版》、Sonic Origins Plus 的 Sonic 1／CD 及《血源诅咒》年度版早期离线场景。《神秘海域 4》仍在开发。

[源码](https://github.com/manjarqo/ps4-native-mac) · [兼容记录与测试条件](https://github.com/manjarqo/ps4-native-mac/blob/main/docs/performance-and-compatibility.md)

<a name="pokémon-legends-arceus-recomp"></a>

#### PLARecomp

**路线：** Switch 1 → Windows · **状态：** 活跃 · **类型：** 静态重编译

《宝可梦传说 阿尔宙斯》的单作静态重编译，目标为 Windows x86-64。项目记录了可玩的 Windows 版，没有确立 Linux 支持。

[源码](https://github.com/artesanalintelligence/PLARecomp)

<a name="杀戮尖塔-2-ios"></a>

#### sts2-ios

**路线：** PC → iOS（iPhone） · **状态：** 实验性 · **类型：** 单作 NativeAOT 原生移植工具链

《杀戮尖塔 2》非官方 iPhone 原生移植。使用 Mono.Cecil、.NET NativeAOT 和 Godot，适配触屏和移动界面。按上游文档，构建需要 Mac、Xcode 及自备 Steam 正版的 macOS 游戏文件。仓库不含游戏本体。

[源码](https://github.com/jhaizhou-ops/sts2-ios) · [原版游戏](https://store.steampowered.com/app/2868840/Slay_the_Spire_2/)

#### XenonRecomp

**路线：** Xbox 360 可执行文件 → C++ → 原生可执行文件 · **状态：** 活跃 · **类型：** 静态重编译器

XenonRecomp 将 Xbox 360 PowerPC 可执行文件转换为可编译到现代平台的 C++。许多 VMX 指令使用 x86 intrinsic 或 SIMDe 实现，setjmp/longjmp 被重定向到原生实现。MMIO 与异常尚未完整支持，因此每款游戏都需要额外的逆向工作。

[源码](https://github.com/hedge-dev/XenonRecomp)

#### Bakugan-Battle-Brawlers-iOS-recomp

**路线：** 《Bakugan: Battle Brawlers》（PS3）→ iPhone 和 iPad · **状态：** 活跃 · **类型：** PPU/SPU 静态重编译与 Metal 渲染

将该游戏的 PS3 PPU 和 SPU 代码重编译为原生 ARM64，使用 Metal 渲染。实验版要求 iOS 或 iPadOS 17+、自行提取的欧版 PS3 游戏数据（BLES00758），以及具备所需权限的应用签名。仅支持这一款游戏。

[源码](https://github.com/Mauryln/Bakugan-Battle-Brawlers-iOS-recomp) · [v1.0.18 版本](https://github.com/Mauryln/Bakugan-Battle-Brawlers-iOS-recomp/releases/tag/v1.0.18)

<a name="decanter-arnavbonigala"></a>

#### decanter

**路线：** Windows x86-64 → macOS (Apple silicon) · **状态：** 活跃 · **类型：** 静态重编译

按游戏将 Windows x86-64 代码静态重编译为 Arm64。作者在 Apple M3 上报告《如龙 0》自由探索 75–95 FPS，《Meccha Chameleon》（UE5）Epic 画质联机对战 20–35 FPS，仅代表上述场景。

[源码](https://github.com/arnavbonigala/decanter)

<a name="need-for-speed-underground-2-recompiled"></a>

#### nfsu2-recompiled

**路线：** Windows x86/x64 → Windows, Android ARM64 · **状态：** 活跃 · **类型：** 静态重编译

使用 PCRecomp 将 PC 原版提前翻译，项目记录 Windows 和 ARM64 Android 进入快速比赛；不代表已验证完整生涯。

[源码](https://github.com/sasky828373/nfsu2-recompiled)

#### Hookshot

**路线：** The Legend of Zelda: Ocarina of Time（Nintendo Switch 2 重制版）→ x86-64 上的 Windows 与 Linux（包括 SteamOS）原生应用 · **状态：** 实验性 · **类型：** 静态重编译移植

Hookshot 在你的 PC 上将游戏的 ARM64 代码重编译为 C，重新实现主机系统服务，并将 NVN2 图形翻译为 Vulkan。它是单款游戏的原生移植，不是通用 Switch 2 模拟器。上游报告已在一台 Ryzen 5 7600X / RTX 4060 Ti PC 上验证科奇里森林的游戏过程、音频、输入与存档；海拉鲁平原及游戏其余部分，以及 AMD、Intel GPU 均尚未测试。它需要你自己的 v131072 更新版游戏（构建 `e0f3ccfa`）、64 位 Windows 10/11 或 glibc 2.35+ 的 x86-64 Linux、支持网格着色器的 Vulkan 1.3 GPU、至少 16 GB 内存，以及构建时约 60 GB 可用空间。项目提供 Windows 构建器与 Linux AppImage 构建工作流，不包含游戏数据、密钥或现成游戏可执行文件。

[源码](https://github.com/NotRexed/Hookshot)

#### uncharted_pc

**路线：** PS4 → Windows · **状态：** 开发中 · **类型：** 同架构原生移植

PS4《神秘海域：德雷克合集》的非官方 x86-64 Windows 10／11 移植。作者声明合集三部均可运行；直接执行原 PS4 游戏代码，图形转译至 Vulkan 1.3，需自备游戏。

[源码](https://github.com/Supermedo/uncharted_pc) · [v0.3.17 发布页](https://github.com/Supermedo/uncharted_pc/releases/tag/v0.3.17)

<a name="native-ios-ports"></a>

#### NativeiOSPorts

**路线：** Xbox 360 → iPhone · **状态：** 实验性 · **类型：** 单作 PowerPC 静态重编译项目索引

作者用 ReXGlue 提前把 Xbox 360 的 PowerPC 代码重编译为 iPhone 的 Arm64 原生代码。各作单独维护，运行范围和帧率以对应项目记录为准。游戏列表先收录三条能核对到游玩场景的作者报告。

[项目索引](https://github.com/ibuhs/nativeiosports)

#### Aurora Silicon

**路线：** ARM64 Linux → Apple 芯片 Mac（原生启动） · **状态：** 测试版 · **类型：** 裸机系统移植

在受支持的 Apple 芯片 Mac 上直接启动 ARM64 Linux，提供安装器、内核和图形驱动。硬件支持因机型和软件版本而异。Windows 移植仍在开发，不属于这条 Linux 路线。

[官网](https://aurorasilicon.org/) · [项目源码](https://github.com/aurora-silicon) · [Linux 支持说明](https://aurorasilicon.org/docs/linux/)

#### BOTWRecompAndroid

**路线：** 《塞尔达传说 旷野之息》（Switch 1.0.0/1.6.0/1.8.2/1.9.0）→ Android ARM64 · **状态：** 实验性 · **类型：** 静态重编译 / 原生 ARM64 执行，NVN→Vulkan

《旷野之息》（Switch 1.0.0、1.6.0、1.8.2 与 1.9.0）的 Android 移植，基于 LAS Recomp 引擎。不是模拟器：Recompiled Mode 在手机上把游戏代码重编译为 C，实验性 Native Mode 直接运行原 ARM64 代码；NVN 图形翻译为 Vulkan。上游自称 Beta，主测机为 POCO F7 Ultra（Adreno 830 + Mesa Turnip 驱动），可从标题画面进入世界游玩；Mali 等未实测 GPU 预期有 bug。需自备游戏文件，项目不含游戏文件。

[源码](https://github.com/mamcjr/BOTWRecompAndroid)

#### TOTKDroid

**路线：** 《塞尔达传说 王国之泪》（Switch 1.4.3）→ Android ARM64 · **状态：** 实验性 · **类型：** 原生 ARM64 执行，NVN→Vulkan

《王国之泪》（Switch 1.4.3）的 Android 移植，fork 自 BOTWRecompAndroid（原名 TOTKRecompAndroid）。游戏 ARM64 代码直接在手机 CPU 上运行，系统层由 runtime 替代，NVN 图形翻译为 Vulkan；静态重编译构建仅保留作开发，App 已不带 builder。上游自称 Beta：序章、洞窟与初始空岛可玩，大部分地图未测。需自备游戏文件，项目不含游戏文件。

[源码](https://github.com/mamcjr/TOTKDroid)

#### LASRecompAndroid

**路线：** 《塞尔达传说 织梦岛》（Switch，2019）→ Android ARM64 · **状态：** 实验性 · **类型：** 静态重编译，NVN→Vulkan

peiikai 的 LAS Recomp 的 Android 移植，运行《织梦岛》（Switch，2019）：静态重编译，NVN 图形翻译为 Vulkan，另有实验性 Native 模式可免去设备上构建。上游自称实验性，报告在 POCO F7 Ultra 上含大地图稳定 60 fps。作者正与上游商量把 Android 工作逐步并回 peiikai/LASRecomp。需自备游戏文件，项目不含游戏文件。

[源码](https://github.com/mamcjr/LASRecompAndroid)

## 法律与实践说明

- **不包含任何内容。** 本列表不含 ROM、ISO、BIOS、主机固件、解密密钥或游戏数据。在本地法律允许的范围内，你必须自行转储并使用自己拥有的内容。
- **模拟器不等于盗版。** 许多模拟器是合法的，但分发或下载受版权保护的游戏、固件与密钥并不合法。转储与格式转换的合法性因司法辖区而异。
- **破解有代价。** 它可能使保修失效、封锁在线服务，并危及账号。PS5 Linux 与自制路线可能无法使用 PSN，固件更新也可能移除漏洞。
- **反作弊与 DRM 不在范围内。** 本列表不涉及绕过内核反作弊、DRM 或账号限制。
- **性能取决于负载。** 能运行 2D 独立游戏的路线，可能在带反作弊的 3A 作品上失败；更快的 CPU 也无法弥补缺失的 GPU 特性。
- **上游项目会变化。** 状态标签反映 2026-10-24 核验的一手资料。MoltenVK 已弃用，Apple silicon 上转向 KosmicKrisp；Apple 计划在 macOS 27 之后结束完整 Rosetta 支持；Switch 模拟器社区已转向社区分支与 Forgejo。如果路线已变化，请提交 Issue。


## 贡献

欢迎贡献。提交 Pull Request 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

简要要求：

- 每个 Pull Request 只处理一个项目，附带一手来源与具体的 Guest → Host 路线。
- 将条目加入正确分类，并在目录中记录有依据的路线。
- 说明状态与主要限制；不要把实验性项目描述为成熟项目。
- 修改 `catalog.json` 后运行 `node scripts/catalog.mjs`，生成中英文 README。
- 不要添加盗版工具、ROM/固件链接或反作弊绕过。
- 运行链接检查，或确认新链接可以访问。

---

以 [MIT 许可证](LICENSE) 授权。项目名称与商标归各自所有者所有。
