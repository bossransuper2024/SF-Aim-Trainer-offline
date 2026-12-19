# CHANGELOG.md

## [1.1.7] - 2026-12-19
### Added
- Added **Free Walk on Stage** (`freeWalk`) option in both the `Training Range` launch bar and the `Training Paused` overlay, removing the front firing-box movement limit so you can freely walk and K-Jump anywhere across the entire 3D stage/courtyard (scaled to the active `Map Size`) with `FREE WALK` shown on the HUD.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.7`.

## [1.1.6] - 2026-12-19
### Removed
- Removed the grey forearm sleeve cylinder (`leftArm` / `leftGlove`) from the first-person rifle viewmodel in `src/engine/weaponSystem.js` so only the clean M4A1-S rifle silhouette renders.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.6`.

## [1.1.5] - 2026-12-19
### Improved
- Rebuilt the `sf1` **SF-1 Soldier** character mesh in `src/engine/soldierTarget.js` (`buildSf1Mesh`) with tapered cylinders, articulated knee pivots & olive-grey curved knee pads, flared BDU jacket skirt, canvas-shaded face & BDU fabric textures, studded belt with tilted pouches & hip canteen, PASGT helmet with flared brim, `SF-1` plate & chin strap, articulated elbows with black gloves, and gold/black FAMAS bullpup rifle.
- Removed the dark top overhang beam from `sf1_training` so the desert sky stays open as in Image 3, and joined the left sleeve smoothly to the gloved hand on the M4A1-S viewmodel.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.5`.

## [1.1.4] - 2026-12-19
### Added
- **SF-1 Training Camp World (`sf1_training`)**: Added the desert courtyard training map in `src/engine/rangeBuilder.js` (sandy ground, two-story sandstone & block buildings with upper dark windows, double metal garage door, center doorway, wooden crates, right elevated catwalk balcony with metal ladder & spotter silhouette, and parked olive-drab military Humvee on the left), plus the Aim-Botz style upper steel/yellow overhang header beam.
- **SF-1 Soldier Bot Model (`sf1`)**: Added the classic Special Force 1 soldier model in `src/engine/soldierTarget.js` (dark helmet with `SF-1` front badge & chin strap, slate-grey BDU uniform, olive-grey knee pads, tactical waist belt with pouches & hip canteen, black gloves, combat boots, FAMAS-style bullpup rifle, and bent-knee tactical stance), set as default on `K-Jump AI Duel`.
- **First-Person Shooting Viewmodel (`src/engine/weaponSystem.js`)**: Upgraded the rifle viewmodel to match a tactical M4A1-S / carry-handle suppressor silhouette with slate-blue sleeve, gloved support hand, inward lower-right framing angle, and `1.82m` shooting eye height.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.4`.

## [1.1.3] - 2026-12-17
### Changed
- Updated `kovaak_lr` (`KovaaK's Smooth Track (1 Orb)`) in `src/engine/kovaakTarget.js` to sweep strictly straight left ↔ right at constant velocity (`0.5–10 m/s`) without random mid-lane reversals, reversing only at the arena boundaries.
- Added **Orb / Bot Speed (m/s)** slider (`0.5–10 m/s`, step `0.5`) in the `Training Range` launch bar (persisted via `botSpeedOverride` in `localStorage`) so players can practice with slow/low orb speeds (`0.5–2.5 m/s`) or fast tracking.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.3`.

## [1.1.2] - 2026-12-16
### Changed
- Updated **KovaaK's Smooth Track (1 Orb)** (`kovaaks_track`) to spawn **1 invincible orb** moving purely **left ↔ right** (`kovaak_lr`) at eye level (`y = 1.72m`) with continuous **hover-tracking + hold-fire** Time-On-Target % scoring (`ON TARGET ·` highlight) and `PURE AIM`.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.2`.

## [1.1.1] - 2026-12-16
### Fixed
- Updated `service-worker.js` `install` handler to precache with `{ cache: 'reload' }` so PWA updates always pull fresh JS/CSS assets from the network rather than stale HTTP disk cache entries.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.1`.

## [1.1.0] - 2026-12-16
### Added
- Added **Map Size** setting (`Compact (CQB)`, `Standard Range`, `Large Range`, `Wide Arena`) in `Training Range` and `src/engine/rangeBuilder.js`, scaling arena width, depth, wall height, distance markers, and bot strafe bounds.
- Added **Map Theme** setting (`Bright Daylight` default, `KovaaK's Bright Grid`, `CS:GO Dust Daylight`, and `Tactical Night`) with brighter daytime lighting, sky, floor grids, and walls so targets stand out clearly.
- Bumped Service Worker cache to `sf-aim-trainer-v1.1.0`.

## [1.0.9] - 2026-12-16
### Added
- Added **KovaaK's Mode** with 3 scenarios (`kovaaks_tile` **KovaaK's 1wall6targets**, `kovaaks_track` **KovaaK's Air Tracking**, and `kovaaks_switch` **KovaaK's Target Switch**).
- Created `src/engine/kovaakTarget.js` rendering neon 3D sphere targets with rotating rings, hit flash feedback, and smooth 3D X/Y/Z air-gliding movement.
- Added `pureAim` mode in `src/engine/weaponSystem.js` (zero recoil kick and zero spread for KovaaK's scenarios, shown as `PURE AIM` on the HUD), `KovaaK's Neon Orb` in `Bot Model Style`, and KovaaK's movement modes in `Custom Presets`.
- Added `./src/engine/kovaakTarget.js` to `service-worker.js` precache (`20` cached assets) and bumped cache to `sf-aim-trainer-v1.0.9`.

## [1.0.8] - 2026-12-16
### Added
- Added **Idle Bots** scenario (`idle_bots`) with stationary CS:GO/SF bots for flicking and multi-bot drills.
- Added **How Many Bots** (`#play-bot-count`, `1–12` bots) slider in the `Training Range` launch bar (persisted via `botCountOverride` in `localStorage`) and expanded `Custom Presets` bot count range to `1–12`.
- Improved target spacing in `src/engine/gameSession.js` (`spawnOneTarget`) to support up to 12 simultaneous bots without overlap.
- Bumped Service Worker cache to `sf-aim-trainer-v1.0.8`.

## [1.0.7] - 2026-12-16
### Added
- Added **CS:GO Counter-Strafe** scenario (`csgo_bots`) and `csgo` AI movement mode (`A-D counter-strafe peeks`, sharp `shot-stops`, and `tactical crouch-peeks`).
- Added CS:GO **CT (Counter-Terrorist)** and **T (Terrorist)** 3D bot model styles in `src/engine/soldierTarget.js` plus a `Bot Model Style` selector (`Scenario Default`, `CS:GO Bots (CT & T)`, `CS:GO CT`, `CS:GO T`, `SF Tactical`) on the `Training Range` launch bar and in `Custom Presets`.
- Bumped Service Worker cache to `sf-aim-trainer-v1.0.7`.

## [1.0.6] - 2026-12-14
### Added
- Added a `Bot HP` slider (`20–300 HP`, step `10`) directly in the `Training Range` launch bar (persisted via `botHpOverride` in `localStorage` and cleared by `Reset Range` or scenario/preset switches), and expanded the `Custom Presets` `Bot / Soldier HP` range to `20–300`.
- Bumped Service Worker cache to `sf-aim-trainer-v1.0.6`.

## [1.0.5] - 2026-12-13
### Added
- Added `run_sf_aim_trainer.bat` one-click Windows server launcher on `http://localhost:4173` (auto-detects `python`, `py`, or `node` fallback).

## [1.0.4] - 2026-12-13
### Added
- Added Shift-hold auto K-Jump (`ShiftLeft` / `ShiftRight`) for the player character in `src/engine/weaponSystem.js` with continuous hop triggers, faster K-Jump strafe speed (`5.9 m/s`), mid-air camera crouch tuck, and `K-JUMP` HUD status indicator.
- Slightly increased AI K-Jump speed, jump impulse, and gravity tempo in `src/engine/soldierTarget.js` and `src/data/defaults.js` (`kjump_duel` and `preset_kjump_pro`).
- Bumped Service Worker cache to `sf-aim-trainer-v1.0.4`.

## [1.0.3] - 2026-12-13
### Added
- Added a quick `Mouse Sensitivity` slider directly in the `Training Range` launch bar, persisted to the active sensitivity profile in IndexedDB.
- Added an `Unlimited Ammo` (`infiniteAmmo`) setting across the `Training Range` launch bar, `Weapon & Recoil` tab, and `Training Paused` overlay, persisted in LocalStorage and reflected in the 3D arena HUD (`∞ / Mag`, `UNLI AMMO`).
- Bumped Service Worker cache to `sf-aim-trainer-v1.0.3`.

## [1.0.2] - 2026-12-13
### Added
- Added Enemy Near Distance (`minDistance`) and Enemy Far Distance (`maxDistance`) sliders in both the `Training Range` launch bar (with `Reset Range` button and LocalStorage persistence) and the `Custom Presets` IndexedDB editor.
- Added fallback aiming (`unlockedAimMode`) and `KeyF` trigger support in `src/engine/gameSession.js` when browser Pointer Lock is unavailable or rejected.
- Bumped Service Worker cache to `sf-aim-trainer-v1.0.2`.

## [1.0.0] - 2026-12-13
### Added
- Built complete offline-first 3D FPS Aim Trainer Progressive Web Application (`index.html`, `styles/main.css`, `src/`).
- Bundled Three.js `0.187.0` ES modules locally in `vendor/three/` with zero external runtime CDN requests.
- Generated local PNG (`192x192`, `512x512`, `maskable 512x512`) and SVG PWA icons in `icons/`.
- Implemented `manifest.json` and `service-worker.js` with full asset precaching, offline navigation fallback, `beforeinstallprompt` install flow, and `SKIP_WAITING` update handling.
- Implemented IndexedDB persistence (`sf_aim_trainer_db`) for `trainingHistory`, `personalRecords`, `statistics`, `weaponProfiles`, `sensitivityConfigs`, and `trainingPresets`, plus LocalStorage UI preferences (`prefs.js`) and JSON backup export/import.
- Built 3D tactical shooting range (`rangeBuilder.js`), articulated soldier targets with Special Force K-Jump AI movement (`soldierTarget.js`), weapon recoil/spread physics (`weaponSystem.js`), procedural Web Audio SFX (`sfx.js`), and 5 training scenarios (`kjump_duel`, `static_flick`, `strafe_track`, `multi_rush`, `headshot_only`).
- Added `PROJECT_MEMORY.md` documenting the offline-first architecture and module map.
