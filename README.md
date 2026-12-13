## Features

- **Offline-First PWA**: Precaches all 19 app files via `service-worker.js` (`sf-aim-trainer-v1.0.6`), supports standalone desktop installation via `manifest.json`, and requires zero external CDNs or backend APIs.
- **5 Training Scenarios**:
  - **K-Jump AI Duel**: Special Force style targets performing vertical hops, mid-air crouch tucks, and rapid air-strafe reversals.
  - **Static Grid Flick**: Stationary targets across staggered range lanes.
  - **Strafe Tracking**: Continuous lateral strafing targets with directional switches.
  - **Multi-Target Rush**: Four active targets combining strafes, forward pushes, and K-Jumps.
  - **Headshot Precision**: Armored targets that take damage only on headshots.
- **Player Auto K-Jump**: Hold `Shift` while moving to chain continuous K-Jumps with increased strafe speed and mid-air crouch tuck.
- **Weapon, Recoil & Spread Lab**:
  - Built-in profiles: `M4A1 Tactical`, `AK-47 Kalash`, `K2 Special Force`, `FAMAS F1`, and `PSG-1 Marksman`, plus custom cloned profiles.
  - Tune RPM, body/headshot damage, magazine size, vertical/horizontal recoil, recoil recovery, hip/ADS spread, bloom, movement inaccuracy, and **Unlimited Ammo**.
- **Quick Range & Aim Controls**:
  - Adjust **Mouse Sensitivity**, **Enemy Near/Far Distance (m)**, **Bot HP (20–300 HP)**, **Unlimited Ammo**, FOV, and dynamic crosshair styling (`classic`, `cross`, `dot`).
- **Offline Persistence & Backup**:
  - Stores training history, personal best records, lifetime stats, weapon profiles, sensitivity configs, and custom presets in **IndexedDB** (`sf_aim_trainer_db`) and UI preferences in `localStorage`.
  - Includes JSON backup export and import (`replace` or `merge`) in the **Offline & Backup** tab.
- **Procedural Web Audio SFX**: Synthesizes rifle shots, body/headshot hit markers, armor clinks, reloads, and countdown beeps with zero external audio files.

---

## Controls

| Input | Action |
| :--- | :--- |
| **Mouse** | Aim (Pointer Lock + fallback aim) |
| **Left Click** / **F** | Fire rifle |
| **Right Click (Hold)** | Aim Down Sights (ADS) |
| **R** | Reload |
| **W A S D** | Move on firing platform |
| **Space** | Jump |
| **Shift (Hold)** | Auto K-Jump |
| **ESC** | Pause & live recoil/sensitivity/ammo menu |

---
