<!-- Generated from catalog.json. -->
# Project route matrix

Compound platform labels and title/device restrictions retain their documented meaning. Absence is not proof of incompatibility.

## By source

| Source | Destination | Projects and scope |
| --- | --- | --- |
| Windows x86/x64 | Windows | native; Arm uses [Windows on Arm emulation](README.md#windows-on-arm-x86x64-emulation), [redalert2-recomp](README.md#red-alert-2-recomp), [nfsu2-recompiled](README.md#need-for-speed-underground-2-recompiled) |
| Windows x86/x64 | Linux | [wine](README.md#wine), [Proton](README.md#proton), [CrossOver](README.md#crossover), [hangover](README.md#hangover), [FEX](README.md#fex), [box64](README.md#box64), [redalert2-recomp](README.md#red-alert-2-recomp) |
| Windows x86/x64 | macOS | [CrossOver](README.md#crossover), [wine](README.md#wine), [Game Porting Toolkit](README.md#game-porting-toolkit), [Rosetta 2](README.md#rosetta-2), [Parallels Desktop](README.md#parallels-desktop), [VMware Fusion](README.md#vmware-fusion), [UTM](README.md#utm), [steamac](README.md#steamac) (Proton + FEX), [redalert2-recomp](README.md#red-alert-2-recomp) |
| Windows x86/x64 | Android | [winlator](README.md#winlator), [Boxedwine](README.md#boxedwine), [DroidDeck](README.md#droiddeck); *[rise-of-the-tomb-raider-android-aot](README.md#rise-of-the-tomb-raider-android-aot) (one title)*; *[shadow-of-the-tomb-raider-android](README.md#shadow-of-the-tomb-raider-android-aot) (one title)*, [nfsu2-recompiled](README.md#need-for-speed-underground-2-recompiled), [BatmanArkhamCityRecomp](README.md#batman-arkham-city-recomp) |
| Windows x86/x64 | Browser | [v86](README.md#v86), [cheerpx-meta](README.md#cheerpx), [JSLinux](README.md#jslinux) |
| Windows x86/x64 | SteamOS | [Proton](README.md#proton), [wine](README.md#wine) |
| Windows x86/x64 | iOS / iPadOS | [Madeira](README.md#madeira), [iDeck](README.md#ideck), [BCD Games](README.md#bcd-games), [playport](README.md#playport), [Porthole](README.md#porthole), *[WineGlass](README.md#wineglass) (limited scope)*, *[recomp-kit](README.md#recomp-kit) (limited scope)*, *[populous-recomp](README.md#populous-recomp) (limited scope)*, [projectreach](README.md#halopad) |
| Windows x86/x64 | macOS (Apple silicon) | [Whisky](README.md#whisky), [krun-gaming](README.md#krun-gaming), [decanter](README.md#decanter-arnavbonigala), [apple-silicon-port-factory](README.md#apple-silicon-port-factory-aspf), [recomp-kit](README.md#recomp-kit), [populous-recomp](README.md#populous-recomp), [projectreach](README.md#halopad) |
| Linux x86/x64 | Windows | [WSL](README.md#wsl), [VirtualBox](README.md#virtualbox) |
| Linux x86/x64 | macOS | [UTM](README.md#utm), [lima](README.md#lima), [VirtualBox](README.md#virtualbox), [qemu](README.md#qemu), [steamac](README.md#steamac) (games via FEX) |
| Linux x86/x64 | iOS / iPadOS | [ish](README.md#ish), [UTM](README.md#utm) |
| Linux x86/x64 | Android | [DroidDeck](README.md#droiddeck) |
| Linux x86/x64 | Browser | [v86](README.md#v86), [JSLinux](README.md#jslinux), [cheerpx-meta](README.md#cheerpx) |
| Linux x86/x64 | Switch | [Lakka](README.md#lakka) |
| Linux x86/x64 | PS5 | [ps5-linux-loader](README.md#ps5-linux) |
| Linux x86/x64 | SteamOS | native |
| Linux x86/x64 | macOS (Apple silicon) | [Apple Virtualization (Linux)](README.md#apple-virtualization-linux): x86-64 user programs in Arm Linux; no 32-bit support claimed. |
| Linux arm64 | Windows | [WSL](README.md#wsl) |
| Linux arm64 | macOS | [UTM](README.md#utm), [lima](README.md#lima), [VirtualBox](README.md#virtualbox), [steamac](README.md#steamac) (SteamOS) |
| Linux arm64 | iOS / iPadOS | [UTM](README.md#utm), *[LinPad](README.md#linpad-os) (iPadOS-only pre-release)* |
| Linux arm64 | Android | [DroidDeck](README.md#droiddeck) |
| Linux arm64 | Switch | [Lakka](README.md#lakka) |
| Linux arm64 | PS5 | [ps5-linux-loader](README.md#ps5-linux) |
| Linux arm64 | SteamOS | — |
| Linux arm64 | macOS (Apple silicon) | [Apple Virtualization (Linux)](README.md#apple-virtualization-linux) |
| Linux arm64 | Apple Silicon Macs | [Aurora Silicon](README.md#aurora-silicon) (native boot; beta) |
| SteamOS | Windows | *[VirtualBox](README.md#virtualbox), [qemu](README.md#qemu)* |
| SteamOS | Linux | *[qemu](README.md#qemu)* |
| SteamOS | SteamOS | native |
| SteamOS | macOS | [steamac](README.md#steamac) (ARM64), *[UTM](README.md#utm), [qemu](README.md#qemu)* |
| SteamOS | Android (alioth) | *[SteamOSforAlioth](README.md#steamosforalioth)* |
| macOS | macOS | native; Intel apps via [Rosetta 2](README.md#rosetta-2) |
| macOS | Linux | [darling](README.md#darling) |
| macOS | iOS / iPadOS | *[Henge](README.md#henge) (full macOS guest)*, *[CyPort](README.md#cyport) (limited scope)*, [agepad](README.md#agepad) |
| macOS | SteamOS | — |
| macOS | PS Vita (homebrew, one title) | *[mina-recomp](README.md#mina-recomp)* |
| macOS | OPPO Pad Mini (OPD2515) | *[OPPO-Pad-Mini-macOS-Release](README.md#oppo-pad-mini-macos)* |
| macOS | Linux on Arm64 | [xnulinux](README.md#xnulinux) (ARM64 host; macOS userspace only) |
| PC | iOS / iPadOS | [sts2-ios](README.md#slay-the-spire-2-ios) |
| iOS apps (early) | Windows | [touchHLE](README.md#touchhle) |
| iOS apps (early) | macOS | [touchHLE](README.md#touchhle) |
| iOS apps (early) | Android | [touchHLE](README.md#touchhle) |
| iOS apps (early) | Linux | [touchHLE](README.md#touchhle) |
| iOS apps (early) | iOS / iPadOS | native (old apps only) |
| iOS apps (early) | SteamOS | — |
| iOS apps (modern) | macOS (Apple silicon) | [PlayCover](README.md#playcover) |
| iOS apps (modern) | iOS / iPadOS | native |
| iOS system (virtual iPhone) | macOS (Apple silicon) | *[vphone-aio](README.md#vphone-aio)* |
| Android | Linux | [waydroid](README.md#waydroid), [redroid-doc](README.md#redroid), [libhybris](README.md#libhybris), *[apksim](README.md#apksim) (headless Docker UI tests)* |
| Android | macOS | [Mac.apk](README.md#macapk), [UTM](README.md#utm), *[apksim](README.md#apksim) (Apple silicon)* |
| Android | iOS / iPadOS | [Husk](README.md#husk) |
| Android | Switch | Switchroot Android (no separate entry) |
| Android | PS5 | *[Hydroid](README.md#hydroid) (arm64 games)* |
| Android | SteamOS | *[waydroid](README.md#waydroid) via Distrobox* |
| Android | Browser | *[wasmdroid](README.md#wasmdroid)* |
| DOS / Windows 3.x–9x | Windows | [dosbox-x](README.md#dosbox-x) |
| DOS / Windows 3.x–9x | Linux | [dosbox-x](README.md#dosbox-x) |
| DOS / Windows 3.x–9x | macOS | [dosbox-x](README.md#dosbox-x) |
| DOS / Windows 3.x–9x | Browser | [v86](README.md#v86), [JSLinux](README.md#jslinux) |
| DOS / Windows 3.x–9x | SteamOS | [dosbox-x](README.md#dosbox-x) |
| DOS / Windows 3.x–9x | iOS / iPadOS | *[UTM SE](README.md#utm) (DOS system emulation)*; [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) (DOS only) |
| GB / GBC / GBA | Windows | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| GB / GBC / GBA | Linux | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| GB / GBC / GBA | macOS | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| GB / GBC / GBA | Android | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| GB / GBC / GBA | iOS / iPadOS | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| GB / GBC / GBA | Switch | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| GB / GBC / GBA | PS5 | [PS5_RetroArch](README.md#ps5-retroarch) |
| GB / GBC / GBA | SteamOS | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| Nintendo DS | Windows | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Nintendo DS | Linux | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Nintendo DS | macOS | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Nintendo DS | Android | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Nintendo DS | iOS / iPadOS | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| Nintendo DS | Switch | [RetroArch](README.md#retroarch) |
| Nintendo DS | SteamOS | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Nintendo 3DS | Windows | [azahar](README.md#azahar) |
| Nintendo 3DS | Linux | [azahar](README.md#azahar) |
| Nintendo 3DS | macOS | [azahar](README.md#azahar) |
| Nintendo 3DS | Android | [azahar](README.md#azahar) |
| Nintendo 3DS | SteamOS | [azahar](README.md#azahar) |
| Nintendo 3DS | iOS / iPadOS | [Folium](README.md#folium); [Provenance](README.md#provenance) (documented 3DS core, build and device restrictions apply) |
| Nintendo 64 | Windows | [RetroArch](README.md#retroarch), [N64Recomp](README.md#n64recomp), [Zelda64Recomp](README.md#zelda64recomp) (native ports) |
| Nintendo 64 | Linux | [RetroArch](README.md#retroarch), [N64Recomp](README.md#n64recomp), [Zelda64Recomp](README.md#zelda64recomp) (native ports) |
| Nintendo 64 | macOS | [RetroArch](README.md#retroarch), [N64Recomp](README.md#n64recomp), [Zelda64Recomp](README.md#zelda64recomp) (native ports) |
| Nintendo 64 | Android | [RetroArch](README.md#retroarch) |
| Nintendo 64 | iOS / iPadOS | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [goldenpad](README.md#goldenpad) |
| Nintendo 64 | Switch | [RetroArch](README.md#retroarch) |
| Nintendo 64 | SteamOS | [RetroArch](README.md#retroarch), [Zelda64Recomp](README.md#zelda64recomp) |
| Nintendo 64 | macOS (Apple silicon) | [goldenpad](README.md#goldenpad) |
| GameCube / Wii | Windows | [dolphin](README.md#dolphin) |
| GameCube / Wii | Linux | [dolphin](README.md#dolphin) |
| GameCube / Wii | macOS | [dolphin](README.md#dolphin) |
| GameCube / Wii | Android | [dolphin](README.md#dolphin) |
| GameCube / Wii | SteamOS | [dolphin](README.md#dolphin) |
| GameCube / Wii | iOS / iPadOS | *[dolphin-ios](README.md#dolphinios) (JIT-dependent beta)* |
| Wii U | Windows | [Cemu](README.md#cemu) |
| Wii U | Linux | [Cemu](README.md#cemu) |
| Wii U | macOS | [Cemu](README.md#cemu) (experimental) |
| Wii U | SteamOS | [Cemu](README.md#cemu) |
| Switch 1 | Windows | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [SavageWindRecomp](README.md#savagewindrecomp), [totk-pc-recomp](README.md#totk-pc-recomp), [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp), [xc3-recomp](README.md#xenoblade-chronicles-3-recomp), [PLARecomp](README.md#pokémon-legends-arceus-recomp) |
| Switch 1 | Linux | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [SavageWindRecomp](README.md#savagewindrecomp), [totk-pc-recomp](README.md#totk-pc-recomp), [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp) |
| Switch 1 | macOS | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [nxnative](README.md#nxnative), [NX2Apple](README.md#nx2apple), [MacNativeGames](README.md#macnativegames), *[S2Arm](README.md#s2arm)*, [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp) |
| Switch 1 | Android | [Eden](README.md#eden), [BOTWRecompAndroid](README.md#botwrecompandroid), [TOTKDroid](README.md#totkdroid), [LASRecompAndroid](README.md#lasrecompandroid) |
| Switch 1 | iOS / iPadOS | [nxnative](README.md#nxnative), [NX2Apple](README.md#nx2apple), [Touchable](README.md#touchable), [MacNativeGames](README.md#macnativegames), *[S2Arm](README.md#s2arm)* |
| Switch 1 | PS5 | [ProsperoEden](README.md#prosperoeden) |
| Switch 1 | SteamOS | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp) |
| Switch 2 | Windows | [Hookshot](README.md#hookshot), [OrbitalsPCRecomp](README.md#liftoff--orbitals-pc-recomp) |
| Switch 2 | Linux | [Hookshot](README.md#hookshot), [OrbitalsPCRecomp](README.md#liftoff--orbitals-pc-recomp) |
| Switch 2 | SteamOS | [Hookshot](README.md#hookshot), [OrbitalsPCRecomp](README.md#liftoff--orbitals-pc-recomp) |
| Switch 2 | iOS / iPadOS | *[S2Arm](README.md#s2arm) (Ocarina of Time and Donkey Kong Bananza)*, *[NX2Apple](README.md#nx2apple) (selected titles)* |
| Switch 2 | macOS | [nxnative](README.md#nxnative), [NX2Apple](README.md#nx2apple), *[MacNativeGames](README.md#macnativegames) (selected experimental titles)* |
| PS1 / PS2 | Windows | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| PS1 / PS2 | Linux | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| PS1 / PS2 | macOS | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| PS1 / PS2 | Switch | *[RetroArch](README.md#retroarch) (PS1)* |
| PS1 / PS2 | Android | [NetherSX2-classic](README.md#nethersx2-classic), [RetroArch](README.md#retroarch) (PS1) |
| PS1 / PS2 | PS5 | [PS5_RetroArch](README.md#ps5-retroarch) |
| PS1 / PS2 | SteamOS | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| PS1 / PS2 | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance), [Folium](README.md#folium) (PS1 only); *[Play-](README.md#play) (PS2, JIT, outside the App Store)* |
| PS3 | Windows | [rpcs3](README.md#rpcs3) |
| PS3 | Linux | [rpcs3](README.md#rpcs3) |
| PS3 | macOS | [rpcs3](README.md#rpcs3) |
| PS3 | iOS / iPadOS | *[Bakugan Recomp](README.md#bakugan-battle-brawlers-ios-recomp)* |
| PS3 | SteamOS | [rpcs3](README.md#rpcs3) |
| PS3 | FreeBSD | [rpcs3](README.md#rpcs3) |
| PS4 | Windows | [shadPS4](README.md#shadps4), [GR2port](README.md#gravity-rush-2-native-port), [driveclub-recomp](README.md#driveclub-native-port), [SpartanPort](README.md#spartanport), [GOW3rehooked](README.md#gow3rehooked), [uncharted_pc](README.md#uncharted_pc) |
| PS4 | Linux | [shadPS4](README.md#shadps4), [GR2port](README.md#gravity-rush-2-native-port), [driveclub-recomp](README.md#driveclub-native-port), [SpartanPort](README.md#spartanport), [GOW3rehooked](README.md#gow3rehooked) |
| PS4 | macOS | [shadPS4](README.md#shadps4), [bloodborne-mac](README.md#bloodborne-native-for-mac), [PS4Recomp](README.md#ps4recomp), [ps4-native-mac](README.md#ps4-native), [GR2port](README.md#gravity-rush-2-native-port), [driveclub-recomp](README.md#driveclub-native-port), [gow3-macos-arm64](README.md#god-of-war-iii-remastered-for-macos), [bloodborne_mac_port](README.md#bloodborne-mac-port-rosetta-2) |
| PS4 | iOS / iPadOS | *[Husk](README.md#husk)*, [god-of-war-3-ios](README.md#olympus-god-of-war-iii) |
| PS4 | SteamOS | [shadPS4](README.md#shadps4) |
| PS4 | Android | [GR2port](README.md#gravity-rush-2-native-port), [gow3_android_daedalus_fork](README.md#god-of-war-iii--daedalus-android-fork), [Bloodborne-Android](README.md#bloodborne-android) |
| PS4 | Switch 1 (homebrew) | [OlympusPort](README.md#olympusport) |
| PS5 | Windows | [KytyPS5](README.md#kytyps5), [sharpemu](README.md#sharpemu) |
| PS5 | Linux | [KytyPS5](README.md#kytyps5), [sharpemu](README.md#sharpemu) |
| PS5 | macOS | [KytyPS5](README.md#kytyps5), *[sharpemu-mac](README.md#sharpemu-mac)* |
| PS5 | SteamOS | *[KytyPS5](README.md#kytyps5), [sharpemu](README.md#sharpemu)* |
| PlayStation Vita | Windows | [Vita3K](README.md#vita3k) |
| PlayStation Vita | Linux | [Vita3K](README.md#vita3k) |
| PlayStation Vita | macOS | [Vita3K](README.md#vita3k) |
| PlayStation Vita | Android | [Vita3K](README.md#vita3k) |
| PlayStation Vita | SteamOS | [Vita3K](README.md#vita3k) |
| Sega Dreamcast | Windows | [flycast](README.md#flycast) |
| Sega Dreamcast | Linux | [flycast](README.md#flycast) |
| Sega Dreamcast | macOS | [flycast](README.md#flycast) |
| Sega Dreamcast | Android | [flycast](README.md#flycast) |
| Sega Dreamcast | Switch | [flycast](README.md#flycast) |
| Sega Dreamcast | Xbox | [flycast](README.md#flycast) |
| Sega Dreamcast | SteamOS | [flycast](README.md#flycast) |
| Sega Dreamcast | iOS / iPadOS | [Provenance](README.md#provenance); *[iFly](README.md#ifly) (Flycast-based iOS beta)* |
| Xbox / Xbox 360 | Windows | [xemu](README.md#xemu), [xenia](README.md#xenia), [XenonRecomp](README.md#xenonrecomp), [UnleashedRecomp](README.md#unleashedrecomp) (native ports) |
| Xbox / Xbox 360 | Linux | [xemu](README.md#xemu), [xenia](README.md#xenia), [XenonRecomp](README.md#xenonrecomp), [UnleashedRecomp](README.md#unleashedrecomp) (native ports) |
| Xbox / Xbox 360 | macOS | [xemu](README.md#xemu) |
| Xbox / Xbox 360 | SteamOS | [xemu](README.md#xemu), [xenia](README.md#xenia), [XenonRecomp](README.md#xenonrecomp), [UnleashedRecomp](README.md#unleashedrecomp) |
| Xbox 360 | iOS / iPadOS | *[NativeiOSPorts](README.md#native-ios-ports) (selected titles)* |
| WebAssembly | Windows | [wasmtime](README.md#wasmtime) |
| WebAssembly | Linux | [wasmtime](README.md#wasmtime) |
| WebAssembly | macOS | [wasmtime](README.md#wasmtime) |
| WebAssembly | Browser | native |
| WebAssembly | SteamOS | [wasmtime](README.md#wasmtime) |
| NES / Famicom | iOS / iPadOS | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| NES / Famicom | macOS | [OpenEmu](README.md#openemu) |
| SNES / Super Famicom | iOS / iPadOS | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| SNES / Super Famicom | macOS | [OpenEmu](README.md#openemu) |
| Virtual Boy | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Virtual Boy | macOS | [OpenEmu](README.md#openemu) |
| Pokémon mini | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Sega Master System / Game Gear | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Sega Master System / Game Gear | macOS | [OpenEmu](README.md#openemu) |
| Sega Genesis / Mega Drive | iOS / iPadOS | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| Sega Genesis / Mega Drive | macOS | [OpenEmu](README.md#openemu) |
| Sega CD / 32X | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Sega CD / 32X | macOS | [OpenEmu](README.md#openemu) |
| Sega Saturn | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Sega Saturn | macOS | [OpenEmu](README.md#openemu) |
| Sega SG-1000 | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| PlayStation Portable | iOS / iPadOS | [ppsspp](README.md#ppsspp), [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| PlayStation Portable | macOS | [OpenEmu](README.md#openemu) |
| Arcade | iOS / iPadOS | [MAME4iOS](README.md#mame4ios) (MAME); [RetroArch](README.md#retroarch) (available arcade cores) |
| Sega NAOMI / Atomiswave | iOS / iPadOS | *[iFly](README.md#ifly) (beta)* |
| Atari 2600 / 5200 / 7800 | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Atari 2600 / 5200 / 7800 | macOS | [OpenEmu](README.md#openemu) |
| Atari Jaguar | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Atari Lynx | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Atari Lynx | macOS | [OpenEmu](README.md#openemu) |
| Atari 8-bit computers | iOS / iPadOS | [Provenance](README.md#provenance) |
| Neo Geo / Neo Geo CD | iOS / iPadOS | [RetroArch](README.md#retroarch); [Provenance](README.md#provenance) (Neo Geo only) |
| Neo Geo Pocket / Color | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Neo Geo Pocket / Color | macOS | [OpenEmu](README.md#openemu): upstream explicitly lists Neo Geo Pocket. |
| WonderSwan / Color | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| WonderSwan / Color | macOS | [OpenEmu](README.md#openemu): upstream explicitly lists WonderSwan. |
| ColecoVision | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| ColecoVision | macOS | [OpenEmu](README.md#openemu) |
| Intellivision | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Intellivision | macOS | [OpenEmu](README.md#openemu) |
| Vectrex | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Vectrex | macOS | [OpenEmu](README.md#openemu) |
| PC Engine / TurboGrafx | iOS / iPadOS | [RetroArch](README.md#retroarch) and [Provenance](README.md#provenance) (including documented CD / SuperGrafx cores) |
| PC-FX | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| PC-FX | macOS | [OpenEmu](README.md#openemu) |
| NEC PC-98 | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| MSX | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| Amiga | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| Commodore 64 and 8-bit relatives | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| ZX Spectrum | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Sharp X68000 | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| Panasonic 3DO | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Philips CD-i | iOS / iPadOS | [Provenance](README.md#provenance) |
| Magnavox Odyssey² | iOS / iPadOS | [Provenance](README.md#provenance) |
| BBC Micro | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| Amstrad CPC / GX4000 | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| Enterprise 128 | iOS / iPadOS | [Provenance](README.md#provenance) |
| Watara Supervision | iOS / iPadOS | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| Fairchild Channel F | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| Palm OS | iOS / iPadOS | [RetroArch](README.md#retroarch) |
| Classic adventure-game engines | iOS / iPadOS | [scummvm](README.md#scummvm); [RetroArch](README.md#retroarch) (ScummVM core; supported games only) |
| Famicom Disk System | macOS | [OpenEmu](README.md#openemu) |
| SG-1000 | macOS | [OpenEmu](README.md#openemu) |
| Odyssey² / Videopac+ | macOS | [OpenEmu](README.md#openemu) |
| Xbox | iOS / iPadOS | [projectreach](README.md#halopad) |
| Xbox | macOS (Apple silicon) | [projectreach](README.md#halopad) |
| iOS | Android | [iDroid](README.md#idroid) (ARM64 only) |
| iPadOS | Android | [iDroid](README.md#idroid) (ARM64 only) |
| iPadOS | Switch OLED | [ios-on-switch-lmao](README.md#ipados-on-switch-oled) (OLED model only) |

## By destination

| Destination | Source | Projects and scope |
| --- | --- | --- |
| Windows | Windows x86/x64 | native; Arm uses [Windows on Arm emulation](README.md#windows-on-arm-x86x64-emulation), [redalert2-recomp](README.md#red-alert-2-recomp), [nfsu2-recompiled](README.md#need-for-speed-underground-2-recompiled) |
| Windows | Linux x86/x64 | [WSL](README.md#wsl), [VirtualBox](README.md#virtualbox) |
| Windows | Linux arm64 | [WSL](README.md#wsl) |
| Windows | SteamOS | *[VirtualBox](README.md#virtualbox), [qemu](README.md#qemu)* |
| Windows | iOS apps (early) | [touchHLE](README.md#touchhle) |
| Windows | DOS / Windows 3.x–9x | [dosbox-x](README.md#dosbox-x) |
| Windows | GB / GBC / GBA | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| Windows | Nintendo DS | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Windows | Nintendo 3DS | [azahar](README.md#azahar) |
| Windows | Nintendo 64 | [RetroArch](README.md#retroarch), [N64Recomp](README.md#n64recomp), [Zelda64Recomp](README.md#zelda64recomp) (native ports) |
| Windows | GameCube / Wii | [dolphin](README.md#dolphin) |
| Windows | Wii U | [Cemu](README.md#cemu) |
| Windows | Switch 1 | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [SavageWindRecomp](README.md#savagewindrecomp), [totk-pc-recomp](README.md#totk-pc-recomp), [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp), [xc3-recomp](README.md#xenoblade-chronicles-3-recomp), [PLARecomp](README.md#pokémon-legends-arceus-recomp) |
| Windows | Switch 2 | [Hookshot](README.md#hookshot), [OrbitalsPCRecomp](README.md#liftoff--orbitals-pc-recomp) |
| Windows | PS1 / PS2 | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| Windows | PS3 | [rpcs3](README.md#rpcs3) |
| Windows | PS4 | [shadPS4](README.md#shadps4), [GR2port](README.md#gravity-rush-2-native-port), [driveclub-recomp](README.md#driveclub-native-port), [SpartanPort](README.md#spartanport), [GOW3rehooked](README.md#gow3rehooked), [uncharted_pc](README.md#uncharted_pc) |
| Windows | PS5 | [KytyPS5](README.md#kytyps5), [sharpemu](README.md#sharpemu) |
| Windows | PlayStation Vita | [Vita3K](README.md#vita3k) |
| Windows | Sega Dreamcast | [flycast](README.md#flycast) |
| Windows | Xbox / Xbox 360 | [xemu](README.md#xemu), [xenia](README.md#xenia), [XenonRecomp](README.md#xenonrecomp), [UnleashedRecomp](README.md#unleashedrecomp) (native ports) |
| Windows | WebAssembly | [wasmtime](README.md#wasmtime) |
| Linux | Windows x86/x64 | [wine](README.md#wine), [Proton](README.md#proton), [CrossOver](README.md#crossover), [hangover](README.md#hangover), [FEX](README.md#fex), [box64](README.md#box64), [redalert2-recomp](README.md#red-alert-2-recomp) |
| Linux | SteamOS | *[qemu](README.md#qemu)* |
| Linux | macOS | [darling](README.md#darling) |
| Linux | iOS apps (early) | [touchHLE](README.md#touchhle) |
| Linux | Android | [waydroid](README.md#waydroid), [redroid-doc](README.md#redroid), [libhybris](README.md#libhybris), *[apksim](README.md#apksim) (headless Docker UI tests)* |
| Linux | DOS / Windows 3.x–9x | [dosbox-x](README.md#dosbox-x) |
| Linux | GB / GBC / GBA | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| Linux | Nintendo DS | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Linux | Nintendo 3DS | [azahar](README.md#azahar) |
| Linux | Nintendo 64 | [RetroArch](README.md#retroarch), [N64Recomp](README.md#n64recomp), [Zelda64Recomp](README.md#zelda64recomp) (native ports) |
| Linux | GameCube / Wii | [dolphin](README.md#dolphin) |
| Linux | Wii U | [Cemu](README.md#cemu) |
| Linux | Switch 1 | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [SavageWindRecomp](README.md#savagewindrecomp), [totk-pc-recomp](README.md#totk-pc-recomp), [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp) |
| Linux | Switch 2 | [Hookshot](README.md#hookshot), [OrbitalsPCRecomp](README.md#liftoff--orbitals-pc-recomp) |
| Linux | PS1 / PS2 | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| Linux | PS3 | [rpcs3](README.md#rpcs3) |
| Linux | PS4 | [shadPS4](README.md#shadps4), [GR2port](README.md#gravity-rush-2-native-port), [driveclub-recomp](README.md#driveclub-native-port), [SpartanPort](README.md#spartanport), [GOW3rehooked](README.md#gow3rehooked) |
| Linux | PS5 | [KytyPS5](README.md#kytyps5), [sharpemu](README.md#sharpemu) |
| Linux | PlayStation Vita | [Vita3K](README.md#vita3k) |
| Linux | Sega Dreamcast | [flycast](README.md#flycast) |
| Linux | Xbox / Xbox 360 | [xemu](README.md#xemu), [xenia](README.md#xenia), [XenonRecomp](README.md#xenonrecomp), [UnleashedRecomp](README.md#unleashedrecomp) (native ports) |
| Linux | WebAssembly | [wasmtime](README.md#wasmtime) |
| macOS | Windows x86/x64 | [CrossOver](README.md#crossover), [wine](README.md#wine), [Game Porting Toolkit](README.md#game-porting-toolkit), [Rosetta 2](README.md#rosetta-2), [Parallels Desktop](README.md#parallels-desktop), [VMware Fusion](README.md#vmware-fusion), [UTM](README.md#utm), [steamac](README.md#steamac) (Proton + FEX), [redalert2-recomp](README.md#red-alert-2-recomp) |
| macOS | Linux x86/x64 | [UTM](README.md#utm), [lima](README.md#lima), [VirtualBox](README.md#virtualbox), [qemu](README.md#qemu), [steamac](README.md#steamac) (games via FEX) |
| macOS | Linux arm64 | [UTM](README.md#utm), [lima](README.md#lima), [VirtualBox](README.md#virtualbox), [steamac](README.md#steamac) (SteamOS) |
| macOS | SteamOS | [steamac](README.md#steamac) (ARM64), *[UTM](README.md#utm), [qemu](README.md#qemu)* |
| macOS | macOS | native; Intel apps via [Rosetta 2](README.md#rosetta-2) |
| macOS | iOS apps (early) | [touchHLE](README.md#touchhle) |
| macOS | Android | [Mac.apk](README.md#macapk), [UTM](README.md#utm), *[apksim](README.md#apksim) (Apple silicon)* |
| macOS | DOS / Windows 3.x–9x | [dosbox-x](README.md#dosbox-x) |
| macOS | GB / GBC / GBA | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| macOS | Nintendo DS | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| macOS | Nintendo 3DS | [azahar](README.md#azahar) |
| macOS | Nintendo 64 | [RetroArch](README.md#retroarch), [N64Recomp](README.md#n64recomp), [Zelda64Recomp](README.md#zelda64recomp) (native ports) |
| macOS | GameCube / Wii | [dolphin](README.md#dolphin) |
| macOS | Wii U | [Cemu](README.md#cemu) (experimental) |
| macOS | Switch 1 | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [nxnative](README.md#nxnative), [NX2Apple](README.md#nx2apple), [MacNativeGames](README.md#macnativegames), *[S2Arm](README.md#s2arm)*, [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp) |
| macOS | Switch 2 | [nxnative](README.md#nxnative), [NX2Apple](README.md#nx2apple), *[MacNativeGames](README.md#macnativegames) (selected experimental titles)* |
| macOS | PS1 / PS2 | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| macOS | PS3 | [rpcs3](README.md#rpcs3) |
| macOS | PS4 | [shadPS4](README.md#shadps4), [bloodborne-mac](README.md#bloodborne-native-for-mac), [PS4Recomp](README.md#ps4recomp), [ps4-native-mac](README.md#ps4-native), [GR2port](README.md#gravity-rush-2-native-port), [driveclub-recomp](README.md#driveclub-native-port), [gow3-macos-arm64](README.md#god-of-war-iii-remastered-for-macos), [bloodborne_mac_port](README.md#bloodborne-mac-port-rosetta-2) |
| macOS | PS5 | [KytyPS5](README.md#kytyps5), *[sharpemu-mac](README.md#sharpemu-mac)* |
| macOS | PlayStation Vita | [Vita3K](README.md#vita3k) |
| macOS | Sega Dreamcast | [flycast](README.md#flycast) |
| macOS | Xbox / Xbox 360 | [xemu](README.md#xemu) |
| macOS | WebAssembly | [wasmtime](README.md#wasmtime) |
| macOS | NES / Famicom | [OpenEmu](README.md#openemu) |
| macOS | SNES / Super Famicom | [OpenEmu](README.md#openemu) |
| macOS | Virtual Boy | [OpenEmu](README.md#openemu) |
| macOS | Sega Master System / Game Gear | [OpenEmu](README.md#openemu) |
| macOS | Sega Genesis / Mega Drive | [OpenEmu](README.md#openemu) |
| macOS | Sega CD / 32X | [OpenEmu](README.md#openemu) |
| macOS | Sega Saturn | [OpenEmu](README.md#openemu) |
| macOS | PlayStation Portable | [OpenEmu](README.md#openemu) |
| macOS | Atari 2600 / 5200 / 7800 | [OpenEmu](README.md#openemu) |
| macOS | Atari Lynx | [OpenEmu](README.md#openemu) |
| macOS | Neo Geo Pocket / Color | [OpenEmu](README.md#openemu): upstream explicitly lists Neo Geo Pocket. |
| macOS | WonderSwan / Color | [OpenEmu](README.md#openemu): upstream explicitly lists WonderSwan. |
| macOS | ColecoVision | [OpenEmu](README.md#openemu) |
| macOS | Intellivision | [OpenEmu](README.md#openemu) |
| macOS | Vectrex | [OpenEmu](README.md#openemu) |
| macOS | PC-FX | [OpenEmu](README.md#openemu) |
| macOS | Famicom Disk System | [OpenEmu](README.md#openemu) |
| macOS | SG-1000 | [OpenEmu](README.md#openemu) |
| macOS | Odyssey² / Videopac+ | [OpenEmu](README.md#openemu) |
| Android | Windows x86/x64 | [winlator](README.md#winlator), [Boxedwine](README.md#boxedwine), [DroidDeck](README.md#droiddeck); *[rise-of-the-tomb-raider-android-aot](README.md#rise-of-the-tomb-raider-android-aot) (one title)*; *[shadow-of-the-tomb-raider-android](README.md#shadow-of-the-tomb-raider-android-aot) (one title)*, [nfsu2-recompiled](README.md#need-for-speed-underground-2-recompiled), [BatmanArkhamCityRecomp](README.md#batman-arkham-city-recomp) |
| Android | Linux x86/x64 | [DroidDeck](README.md#droiddeck) |
| Android | Linux arm64 | [DroidDeck](README.md#droiddeck) |
| Android | iOS apps (early) | [touchHLE](README.md#touchhle) |
| Android | GB / GBC / GBA | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| Android | Nintendo DS | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| Android | Nintendo 3DS | [azahar](README.md#azahar) |
| Android | Nintendo 64 | [RetroArch](README.md#retroarch) |
| Android | GameCube / Wii | [dolphin](README.md#dolphin) |
| Android | Switch 1 | [Eden](README.md#eden), [BOTWRecompAndroid](README.md#botwrecompandroid), [TOTKDroid](README.md#totkdroid), [LASRecompAndroid](README.md#lasrecompandroid) |
| Android | PS1 / PS2 | [NetherSX2-classic](README.md#nethersx2-classic), [RetroArch](README.md#retroarch) (PS1) |
| Android | PS4 | [GR2port](README.md#gravity-rush-2-native-port), [gow3_android_daedalus_fork](README.md#god-of-war-iii--daedalus-android-fork), [Bloodborne-Android](README.md#bloodborne-android) |
| Android | PlayStation Vita | [Vita3K](README.md#vita3k) |
| Android | Sega Dreamcast | [flycast](README.md#flycast) |
| Android | iOS | [iDroid](README.md#idroid) (ARM64 only) |
| Android | iPadOS | [iDroid](README.md#idroid) (ARM64 only) |
| Browser | Windows x86/x64 | [v86](README.md#v86), [cheerpx-meta](README.md#cheerpx), [JSLinux](README.md#jslinux) |
| Browser | Linux x86/x64 | [v86](README.md#v86), [JSLinux](README.md#jslinux), [cheerpx-meta](README.md#cheerpx) |
| Browser | Android | *[wasmdroid](README.md#wasmdroid)* |
| Browser | DOS / Windows 3.x–9x | [v86](README.md#v86), [JSLinux](README.md#jslinux) |
| Browser | WebAssembly | native |
| SteamOS | Windows x86/x64 | [Proton](README.md#proton), [wine](README.md#wine) |
| SteamOS | Linux x86/x64 | native |
| SteamOS | Linux arm64 | — |
| SteamOS | SteamOS | native |
| SteamOS | macOS | — |
| SteamOS | iOS apps (early) | — |
| SteamOS | Android | *[waydroid](README.md#waydroid) via Distrobox* |
| SteamOS | DOS / Windows 3.x–9x | [dosbox-x](README.md#dosbox-x) |
| SteamOS | GB / GBC / GBA | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| SteamOS | Nintendo DS | [melonDS](README.md#melonds), [RetroArch](README.md#retroarch) |
| SteamOS | Nintendo 3DS | [azahar](README.md#azahar) |
| SteamOS | Nintendo 64 | [RetroArch](README.md#retroarch), [Zelda64Recomp](README.md#zelda64recomp) |
| SteamOS | GameCube / Wii | [dolphin](README.md#dolphin) |
| SteamOS | Wii U | [Cemu](README.md#cemu) |
| SteamOS | Switch 1 | [Ryujinx](README.md#ryujinx), [Eden](README.md#eden), [super-odyssey-pc-recomp](README.md#super-odyssey-pc-recomp) |
| SteamOS | Switch 2 | [Hookshot](README.md#hookshot), [OrbitalsPCRecomp](README.md#liftoff--orbitals-pc-recomp) |
| SteamOS | PS1 / PS2 | [duckstation](README.md#duckstation), [pcsx2](README.md#pcsx2), [RetroArch](README.md#retroarch) |
| SteamOS | PS3 | [rpcs3](README.md#rpcs3) |
| SteamOS | PS4 | [shadPS4](README.md#shadps4) |
| SteamOS | PS5 | *[KytyPS5](README.md#kytyps5), [sharpemu](README.md#sharpemu)* |
| SteamOS | PlayStation Vita | [Vita3K](README.md#vita3k) |
| SteamOS | Sega Dreamcast | [flycast](README.md#flycast) |
| SteamOS | Xbox / Xbox 360 | [xemu](README.md#xemu), [xenia](README.md#xenia), [XenonRecomp](README.md#xenonrecomp), [UnleashedRecomp](README.md#unleashedrecomp) |
| SteamOS | WebAssembly | [wasmtime](README.md#wasmtime) |
| iOS / iPadOS | Windows x86/x64 | [Madeira](README.md#madeira), [iDeck](README.md#ideck), [BCD Games](README.md#bcd-games), [playport](README.md#playport), [Porthole](README.md#porthole), *[WineGlass](README.md#wineglass) (limited scope)*, *[recomp-kit](README.md#recomp-kit) (limited scope)*, *[populous-recomp](README.md#populous-recomp) (limited scope)*, [projectreach](README.md#halopad) |
| iOS / iPadOS | Linux x86/x64 | [ish](README.md#ish), [UTM](README.md#utm) |
| iOS / iPadOS | Linux arm64 | [UTM](README.md#utm), *[LinPad](README.md#linpad-os) (iPadOS-only pre-release)* |
| iOS / iPadOS | macOS | *[Henge](README.md#henge) (full macOS guest)*, *[CyPort](README.md#cyport) (limited scope)*, [agepad](README.md#agepad) |
| iOS / iPadOS | PC | [sts2-ios](README.md#slay-the-spire-2-ios) |
| iOS / iPadOS | iOS apps (early) | native (old apps only) |
| iOS / iPadOS | iOS apps (modern) | native |
| iOS / iPadOS | Android | [Husk](README.md#husk) |
| iOS / iPadOS | DOS / Windows 3.x–9x | *[UTM SE](README.md#utm) (DOS system emulation)*; [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) (DOS only) |
| iOS / iPadOS | GB / GBC / GBA | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| iOS / iPadOS | Nintendo DS | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| iOS / iPadOS | Nintendo 3DS | [Folium](README.md#folium); [Provenance](README.md#provenance) (documented 3DS core, build and device restrictions apply) |
| iOS / iPadOS | Nintendo 64 | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [goldenpad](README.md#goldenpad) |
| iOS / iPadOS | GameCube / Wii | *[dolphin-ios](README.md#dolphinios) (JIT-dependent beta)* |
| iOS / iPadOS | Switch 1 | [nxnative](README.md#nxnative), [NX2Apple](README.md#nx2apple), [Touchable](README.md#touchable), [MacNativeGames](README.md#macnativegames), *[S2Arm](README.md#s2arm)* |
| iOS / iPadOS | Switch 2 | *[S2Arm](README.md#s2arm) (Ocarina of Time and Donkey Kong Bananza)*, *[NX2Apple](README.md#nx2apple) (selected titles)* |
| iOS / iPadOS | PS1 / PS2 | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance), [Folium](README.md#folium) (PS1 only); *[Play-](README.md#play) (PS2, JIT, outside the App Store)* |
| iOS / iPadOS | PS3 | *[Bakugan Recomp](README.md#bakugan-battle-brawlers-ios-recomp)* |
| iOS / iPadOS | PS4 | *[Husk](README.md#husk)*, [god-of-war-3-ios](README.md#olympus-god-of-war-iii) |
| iOS / iPadOS | Sega Dreamcast | [Provenance](README.md#provenance); *[iFly](README.md#ifly) (Flycast-based iOS beta)* |
| iOS / iPadOS | Xbox 360 | *[NativeiOSPorts](README.md#native-ios-ports) (selected titles)* |
| iOS / iPadOS | NES / Famicom | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| iOS / iPadOS | SNES / Super Famicom | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| iOS / iPadOS | Virtual Boy | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Pokémon mini | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Sega Master System / Game Gear | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Sega Genesis / Mega Drive | [RetroArch](README.md#retroarch), [Delta](README.md#delta), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| iOS / iPadOS | Sega CD / 32X | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Sega Saturn | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Sega SG-1000 | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | PlayStation Portable | [ppsspp](README.md#ppsspp), [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Arcade | [MAME4iOS](README.md#mame4ios) (MAME); [RetroArch](README.md#retroarch) (available arcade cores) |
| iOS / iPadOS | Sega NAOMI / Atomiswave | *[iFly](README.md#ifly) (beta)* |
| iOS / iPadOS | Atari 2600 / 5200 / 7800 | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Atari Jaguar | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Atari Lynx | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Atari 8-bit computers | [Provenance](README.md#provenance) |
| iOS / iPadOS | Neo Geo / Neo Geo CD | [RetroArch](README.md#retroarch); [Provenance](README.md#provenance) (Neo Geo only) |
| iOS / iPadOS | Neo Geo Pocket / Color | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | WonderSwan / Color | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| iOS / iPadOS | ColecoVision | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance), [Folium](README.md#folium) |
| iOS / iPadOS | Intellivision | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Vectrex | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | PC Engine / TurboGrafx | [RetroArch](README.md#retroarch) and [Provenance](README.md#provenance) (including documented CD / SuperGrafx cores) |
| iOS / iPadOS | PC-FX | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | NEC PC-98 | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | MSX | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | Amiga | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | Commodore 64 and 8-bit relatives | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | ZX Spectrum | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Sharp X68000 | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | Panasonic 3DO | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Philips CD-i | [Provenance](README.md#provenance) |
| iOS / iPadOS | Magnavox Odyssey² | [Provenance](README.md#provenance) |
| iOS / iPadOS | BBC Micro | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | Amstrad CPC / GX4000 | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | Enterprise 128 | [Provenance](README.md#provenance) |
| iOS / iPadOS | Watara Supervision | [RetroArch](README.md#retroarch), [Provenance](README.md#provenance) |
| iOS / iPadOS | Fairchild Channel F | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | Palm OS | [RetroArch](README.md#retroarch) |
| iOS / iPadOS | Classic adventure-game engines | [scummvm](README.md#scummvm); [RetroArch](README.md#retroarch) (ScummVM core; supported games only) |
| iOS / iPadOS | Xbox | [projectreach](README.md#halopad) |
| macOS (Apple silicon) | Windows x86/x64 | [Whisky](README.md#whisky), [krun-gaming](README.md#krun-gaming), [decanter](README.md#decanter-arnavbonigala), [apple-silicon-port-factory](README.md#apple-silicon-port-factory-aspf), [recomp-kit](README.md#recomp-kit), [populous-recomp](README.md#populous-recomp), [projectreach](README.md#halopad) |
| macOS (Apple silicon) | Linux x86/x64 | [Apple Virtualization (Linux)](README.md#apple-virtualization-linux): x86-64 user programs in Arm Linux; no 32-bit support claimed. |
| macOS (Apple silicon) | Linux arm64 | [Apple Virtualization (Linux)](README.md#apple-virtualization-linux) |
| macOS (Apple silicon) | iOS apps (modern) | [PlayCover](README.md#playcover) |
| macOS (Apple silicon) | iOS system (virtual iPhone) | *[vphone-aio](README.md#vphone-aio)* |
| macOS (Apple silicon) | Nintendo 64 | [goldenpad](README.md#goldenpad) |
| macOS (Apple silicon) | Xbox | [projectreach](README.md#halopad) |
| Switch | Linux x86/x64 | [Lakka](README.md#lakka) |
| Switch | Linux arm64 | [Lakka](README.md#lakka) |
| Switch | Android | Switchroot Android (no separate entry) |
| Switch | GB / GBC / GBA | [mgba](README.md#mgba), [RetroArch](README.md#retroarch) |
| Switch | Nintendo DS | [RetroArch](README.md#retroarch) |
| Switch | Nintendo 64 | [RetroArch](README.md#retroarch) |
| Switch | PS1 / PS2 | *[RetroArch](README.md#retroarch) (PS1)* |
| Switch | Sega Dreamcast | [flycast](README.md#flycast) |
| PS5 | Linux x86/x64 | [ps5-linux-loader](README.md#ps5-linux) |
| PS5 | Linux arm64 | [ps5-linux-loader](README.md#ps5-linux) |
| PS5 | Android | *[Hydroid](README.md#hydroid) (arm64 games)* |
| PS5 | GB / GBC / GBA | [PS5_RetroArch](README.md#ps5-retroarch) |
| PS5 | Switch 1 | [ProsperoEden](README.md#prosperoeden) |
| PS5 | PS1 / PS2 | [PS5_RetroArch](README.md#ps5-retroarch) |
| Apple Silicon Macs | Linux arm64 | [Aurora Silicon](README.md#aurora-silicon) (native boot; beta) |
| Android (alioth) | SteamOS | *[SteamOSforAlioth](README.md#steamosforalioth)* |
| PS Vita (homebrew, one title) | macOS | *[mina-recomp](README.md#mina-recomp)* |
| OPPO Pad Mini (OPD2515) | macOS | *[OPPO-Pad-Mini-macOS-Release](README.md#oppo-pad-mini-macos)* |
| Linux on Arm64 | macOS | [xnulinux](README.md#xnulinux) (ARM64 host; macOS userspace only) |
| FreeBSD | PS3 | [rpcs3](README.md#rpcs3) |
| Switch 1 (homebrew) | PS4 | [OlympusPort](README.md#olympusport) |
| Xbox | Sega Dreamcast | [flycast](README.md#flycast) |
| Switch OLED | iPadOS | [ios-on-switch-lmao](README.md#ipados-on-switch-oled) (OLED model only) |
