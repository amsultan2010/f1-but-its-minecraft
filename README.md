<div align="center">

# F1 But It's Minecraft

**Real Formula 1 circuits and iconic eras, rebuilt as 14 handcrafted pure-nature voxel biomes — playable at 60 FPS directly in your browser with zero backend.**

[![Play Live on Vercel](https://img.shields.io/badge/Play%20Live-f1butitsminecraft.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://f1butitsminecraft.vercel.app)
[![MIT License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](./LICENSE)
[![Three.js](https://img.shields.io/badge/Three.js-0.169-049ef4?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![14 Circuits](https://img.shields.io/badge/Circuits-14%20Biomes-f97316?style=for-the-badge)](#circuits--biomes)
[![8 Cameras](https://img.shields.io/badge/Cameras-8%20Views-a855f7?style=for-the-badge)](#cameras--audio)
[![Zero Backend](https://img.shields.io/badge/Deploy-Zero--Backend%20Static-06b6d4?style=for-the-badge)](#local-development--building)

<br />

<a href="https://f1butitsminecraft.vercel.app">
  <img src="./src/og-image.png" alt="F1 But It's Minecraft" width="760" />
</a>

</div>

---

## Overview & Highlights

- **14 Pure-Nature Minecraft Biomes on Real F1 Layouts** — Every circuit follows its real-world Formula 1 geometry ([bacinger/f1-circuits](https://github.com/bacinger/f1-circuits)) sculpted across untouched natural voxel worlds: bioluminescent Deep Dark & Lush Caves, cherry-blossom sunsets, seafloor coral reefs, volcanic Nether lava seas, and aurora-lit Arctic tundra.
- **Custom 4-Wheel Pacejka-Style Physics** — Independent tyre loads with combined longitudinal/lateral slip, roll-stiffness load transfer, limited-slip differential, sequential auto gearbox, `2026` Active Aero (Z/X modes), and configurable assists (Traction Control, ABS, Steering Assist).
- **3 Iconic F1 Eras & 13 Real-Geometry Cars** — Race the `2026` 1.6L V6 turbo-hybrid, `2010` 18,000 RPM V8, or `2006` 19,000 RPM grooved-tyre V8 grids, each with distinct physics, engine audio, and Meshopt-compressed GLB car models.
- **BSL / RTX-Style WebGL Shaders & Adaptive 60 FPS** — Custom post-processing and per-biome lighting profiles with directional aerial fog, Dual-Kawase bloom, CAS sharpening, sun shafts, ACES tonemapping, Northern Lights, underwater caustics, and automatic dynamic quality scaling.
- **Multi-Threaded Voxel Terrain Streaming** — Quadtree LOD chunks build off the main thread in a priority-scheduled Web Worker pool and stream to the GPU as zero-copy transferable typed arrays.
- **8 Dynamic Cameras & Doppler AudioWorklet Synth** — From visor-level `Cockpit` and sweeping `Heli` to unobstructed trackside `TV Broadcast` cameras with live stereo Doppler fly-by audio, driven by a procedural Web Audio `AudioWorklet` engine synthesizer.
- **Ghost Car & Dynamic Racing Line** — Chase your personal-best lap ghost and follow a minimum-curvature, colour-coded racing line (green throttle, yellow coast, red braking).

---

## Circuits & Biomes

All 14 circuits in in-game track order:

| | Circuit | Biome | Turns | Signature Natural Highlights |
| :---: | :--- | :--- | :---: | :--- |
| 🇸🇦 | **Jeddah** | Caves & Deep Dark | 27 | Deep Dark sculk caverns, bioluminescent Lush Caves, pitch-dark void sky & glowing dripstone |
| 🇲🇨 | **Monaco** | Shore | 19 | Untouched Mediterranean shoreline, turquoise bay, coastal sea stacks & sea cave tunnel |
| 🇺🇸 | **Austin** | Badlands | 20 | Layered terracotta mesa canyon, winding canyon river & red-sand plateaus |
| 🇬🇧 | **Silverstone** | Plains | 18 | Rolling wildflower plains, tranquil lakes & wide high-speed sightlines |
| 🇨🇦 | **Montreal** | Tundra | 14 | Snowy glacial tundra, towering packed-ice spikes & shimmering Northern Lights |
| 🇯🇵 | **Suzuka** | Cherry | 18 | Blossom-filled Cherry Grove under a warm sunset with the iconic figure-8 overpass bridge |
| 🇺🇸 | **Las Vegas** | Nether | 17 | Crimson & Warped Nether forests, basalt formations & blazing volcanic lava seas |
| 🇧🇪 | **Spa** | Taiga | 19 | Misty Taiga pine ridges, towering redwood valley & sweeping elevation changes |
| 🇶🇦 | **Lusail** | Desert | 16 | Golden Arabian desert dunes, natural sandstone arches & palm-lined oases |
| 🇮🇹 | **Monza** | Forest | 11 | Dense Dark Oak canopy, giant red & brown mushrooms & high-speed forest straights |
| 🇺🇸 | **Miami** | Ocean | 19 | Driven across the seafloor through vibrant coral reefs, kelp forests, thermal vents & underwater caustics |
| 🇧🇷 | **Interlagos** | Jungle | 15 | Lush tropical rainforest, karst limestone cliffs & cascading jungle waterfalls |
| 🇲🇽 | **Mexico City** | Peaks | 17 | High-altitude snow-capped alpine peaks, glacial ridges & crisp mountain vistas |
| 🇦🇹 | **Red Bull Ring** | Meadow | 10 | Giant alpine redwoods, sunlit wildflower meadows & sweeping valley views |

---

## F1 Eras & Cars

| Era | Power Unit | Max RPM / Gears | Mass | Key Trait | Teams |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **2026** | 1.6L V6 Turbo Hybrid (400 kW ICE + 350 kW ERS) | 12,000 RPM · 8-speed | 800 kg | Active Aero (Z/X modes) · 50/50 hybrid | `Bull` (#3), `Laren` (#1), `Martin` (#14), `Aud` (#27), `Caddy` (#11) |
| **2010** | 2.4L Naturally Aspirated V8 (560 kW) | 18,000 RPM · 7-speed | 620 kg | Slick tyres · no refuelling | `Rrari` (#8), `Merc` (#3), `Will` (#9), `Saub` (#22), `Lot` (#18) |
| **2006** | 2.4L Naturally Aspirated V8 (565 kW) | 19,000 RPM · 7-speed | 605 kg | Screaming V8 · grooved tyres | `Nault` (#1), `Rrari` (#5), `Hond` (#12) |

---

## Cameras & Audio

### 8 Camera Modes (`C` to cycle)

1. **`Pro Chase`** — Responsive racing chase cam *(right-click drag to orbit)*
2. **`Low Action`** — Ground-hugging dramatic chase cam *(right-click drag to orbit)*
3. **`TV Pod`** — Classic roll-hoop T-cam broadcast view
4. **`Cockpit`** — Driver eye-level visor perspective
5. **`Nose`** — Low front-wing high-speed view
6. **`Scenic Chase`** — Pulled-back panoramic chase showcasing the surrounding biome *(right-click drag to orbit)*
7. **`Heli`** — Dynamic aerial helicopter tracking cam *(right-click drag to orbit)*
8. **`TV Broadcast`** — Unobstructed trackside television cameras with automatic tree/terrain line-of-sight clearance and stereo Doppler fly-by audio

### Procedural Web Audio Engine (`AudioWorklet`)

Zero engine samples — every note is synthesized in real time inside an `AudioWorkletProcessor` (`src/js/audio.js`):
- Era-specific combustion pulse trains & exhaust formants (`V6` turbo hybrid vs. `18k`/`19k` RPM `V8`)
- Turbo spool, MGU-K / straight-cut gear whine, rev-limiter bounce, and off-throttle overrun pops
- Dynamic tyre scrub, kerb rumble, off-road surface grain, wind rush, and tunnel/cave acoustics
- Stereo panning and relativistic **Doppler pitch-shift** during `TV Broadcast` fly-bys

---

## Controls

### Keyboard & Mouse

| Action | Input |
| :--- | :--- |
| **Throttle** | `W` or `↑` |
| **Brake / Reverse** *(hold at standstill)* | `S`, `↓`, or `Space` *(hard brake)* |
| **Steer** | `A` / `D` or `←` / `→` |
| **Active Aero / DRS** *(2026 era)* | `E` |
| **Cycle Camera** *(8 modes)* | `C` |
| **Orbit Camera** *(Chase & Heli cams)* | `Right-click + drag` |
| **Reset Car onto Track** | `R` |
| **Mute / Unmute Audio** | `M` |
| **Pause / Back** | `Esc` or `P` |
| **Navigate Menus** *(Tracks, Garage)* | `←` `→` `↑` `↓` |

### Gamepad & Touch

- **Gamepad (Analog):** `RT` Throttle · `LT` Brake · `Left Stick` Steer · `Y` / `△` Cycle Camera
- **Touch (Mobile / Tablet):** Left analog slide-to-steer zone · Right `GAS` / `BRAKE` pedals · On-screen `CAM`, `DRS`, `RESET`, `PAUSE`, and fullscreen buttons

### In-Game Options & Driving Assists

Open **Options** (from the title or pause menu) to toggle **Ghost Car**, **Racing Line**, **Traction Control** (`Off` / `Medium` / `High`), **ABS**, **Steering Assist**, **Track Walls**, **Speed Units** (`km/h` / `mph`), **Graphics Quality Presets**, **Shadows**, **View Distance**, **Resolution Scale**, **FPS Counter**, and **Adaptive 60 FPS**.

---

## Local Development & Building

> **Note:** Car `.glb` models and Web Workers load via `fetch`, so serve `docs/` over HTTP rather than opening `docs/index.html` with `file://`.

```bash
# 1. Install build & tooling dependencies
npm install

# 2. Bundle src/ into the static deployable docs/ directory
npm run build
# (equivalent to ./build.sh)

# 3. Serve locally
npx serve docs
```

`build.sh` bundles `src/js/main.js` (ESM) and `src/js/tileworker.js` (IIFE) with `esbuild`, copies static assets into `docs/`, and injects SHA-256 content-hash query strings into `docs/index.html` and `docs/main.js` for clean browser/CDN cache busting. The resulting `docs/` directory is a completely static, zero-backend bundle ready for Vercel or GitHub Pages.

### Project Structure

```text
.
├── build.sh                  # Production esbuild bundler -> docs/
├── package.json              # Dependencies and build script
├── vercel.json               # Vercel static hosting & cache headers
├── LICENSE                   # MIT License
├── src/
│   ├── index.html            # Game shell, Minecraft-styled UI & HUD template
│   ├── atlas.png / .json     # Block texture atlas & UV mapping
│   ├── thumbs.png            # Track card thumbnails sprite sheet
│   ├── og-image.png          # Open Graph preview image
│   └── js/
│       ├── main.js           # App entry, loop, cameras, HUD, menus, input, ghost
│       ├── data.js           # 3 eras, 13 teams, physics configs & 14 biome specs
│       ├── physics.js        # 4-wheel Pacejka-style vehicle dynamics & assists
│       ├── audio.js          # Procedural Web Audio AudioWorklet engine & Doppler synth
│       ├── world.js          # Voxel terrain generator, track spline & quadtree LOD
│       ├── structures.js     # Pure-nature biome landmarks & far-LOD proxies
│       ├── tilepool.js       # Priority-scheduled Web Worker pool (zero-copy tiles)
│       ├── tileworker.js     # Background terrain tile builder worker
│       ├── rtx.js            # Per-biome BSL/RTX lighting profiles & adaptive 60 FPS
│       ├── fx.js             # Fog, sky, clouds, Dual-Kawase bloom, CAS, sun shafts
│       ├── car2.js           # GLB car loader, wheel spin/steer & materials
│       ├── racingline.js     # Minimum-curvature speed-profile racing line
│       ├── noise.js          # Seeded PRNG & 2D simplex noise helpers
│       └── tracks.json       # Preprocessed 14 real-world F1 circuit splines
├── docs/                     # Built static game bundle + 13 Meshopt .glb car models
└── tools/                    # Asset pipeline (GLB optimization, track & thumb scripts)
```

---

## Credits

- **Circuit Layouts:** Real-world F1 circuit outlines from [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) (MIT).
- **Block Textures:** Luanti / Minetest Game & Nether mod (CC BY-SA).
- **Author:** Built by Abdullah Sultan.

## License

Released under the [MIT License](./LICENSE).
