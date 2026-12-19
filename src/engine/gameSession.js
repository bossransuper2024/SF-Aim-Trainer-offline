import * as THREE from '../../vendor/three/three.module.js';
import { buildTrainingRange } from './rangeBuilder.js';
import { KovaakTarget } from './kovaakTarget.js';
import { SoldierTarget } from './soldierTarget.js';
import { WeaponSystem } from './weaponSystem.js';

export class GameSession {
  constructor(canvas, audioEngine, callbacks) {
    this.canvas = canvas;
    this.audio = audioEngine;
    this.callbacks = callbacks || {};

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(90, 16 / 9, 0.05, 180);
    this.scene.add(this.camera);

    this.rangeFx = buildTrainingRange(this.scene);
    this.environmentObjects = [];
    this.refreshEnvironmentObjects();

    this.weaponSystem = new WeaponSystem(this.camera, this.audio);

    this.targets = [];
    this.nextTargetId = 1;
    this.trackRaycaster = new THREE.Raycaster();
    this.keys = {};
    this.running = false;
    this.paused = false;
    this.rafId = null;
    this.lastFrameTime = 0;
    this.fpsCounter = 60;
    this.fpsAccum = 0;
    this.fpsFrames = 0;

    this.activeConfig = null;
    this.activeWeapon = null;
    this.activeSens = null;
    this.prefs = null;

    this.stats = this.createEmptySessionStats();

    this.bindEvents();
    this.resize();
  }

  createEmptySessionStats() {
    return {
      timeLeftSec: 60,
      elapsedSec: 0,
      shotsFired: 0,
      hits: 0,
      headshots: 0,
      kills: 0,
      damage: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      reactionTimesMs: [],
      trackingTimeSec: 0,
      onTargetTimeSec: 0,
      hoverTickAccum: 0,
      isOnTarget: false,
    };
  }

  bindEvents() {
    this.onResize = () => this.resize();
    window.addEventListener('resize', this.onResize);

    this.onKeyDown = (e) => {
      this.keys[e.code] = true;
      if (!this.running) return;
      if (e.code === 'KeyR' && !this.paused) {
        this.weaponSystem.startReload();
      }
      if (e.code === 'KeyF' && !this.paused) {
        this.weaponSystem.setTrigger(true);
      }
      if (e.code === 'Escape' && !this.paused) {
        this.pause();
      }
    };
    this.onKeyUp = (e) => {
      this.keys[e.code] = false;
      if (e.code === 'KeyF') {
        this.weaponSystem.setTrigger(false);
      }
    };
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);

    this.unlockedAimMode = false;
    this.lastMousePos = null;

    this.onMouseMove = (e) => {
      if (!this.running || this.paused) return;
      if (document.pointerLockElement === this.canvas) {
        this.weaponSystem.handleMouseMove(e.movementX || 0, e.movementY || 0);
      } else if (this.unlockedAimMode) {
        if (this.lastMousePos) {
          const dx = e.clientX - this.lastMousePos.x;
          const dy = e.clientY - this.lastMousePos.y;
          this.weaponSystem.handleMouseMove(dx, dy);
        }
        this.lastMousePos = { x: e.clientX, y: e.clientY };
      }
    };
    window.addEventListener('mousemove', this.onMouseMove);

    this.onMouseDown = (e) => {
      if (!this.running || this.paused) return;
      const isLocked = document.pointerLockElement === this.canvas;
      if (!isLocked && !this.unlockedAimMode) {
        this.lastMousePos = { x: e.clientX, y: e.clientY };
        this.requestLock();
        // If lock does not engage immediately (e.g. embedded webviews), enable fallback aim & fire
        setTimeout(() => {
          if (this.running && !this.paused && document.pointerLockElement !== this.canvas) {
            this.unlockedAimMode = true;
          }
        }, 80);
      }
      if (e.button === 0) {
        this.weaponSystem.setTrigger(true);
      } else if (e.button === 2) {
        this.weaponSystem.setAds(true);
      }
    };
    this.onMouseUp = (e) => {
      if (e.button === 0) {
        this.weaponSystem.setTrigger(false);
      } else if (e.button === 2) {
        this.weaponSystem.setAds(false);
      }
    };
    this.canvas.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);

    this.onContextMenu = (e) => {
      if (this.running) e.preventDefault();
    };
    this.canvas.addEventListener('contextmenu', this.onContextMenu);

    this.onPointerLockChange = () => {
      const locked = document.pointerLockElement === this.canvas;
      if (locked) {
        this.unlockedAimMode = false;
      } else if (this.running && !this.paused && !this.unlockedAimMode) {
        this.pause();
      }
    };
    document.addEventListener('pointerlockchange', this.onPointerLockChange);

    this.onPointerLockError = () => {
      this.unlockedAimMode = true;
    };
    document.addEventListener('pointerlockerror', this.onPointerLockError);
  }

  resize() {
    const width = window.innerWidth || 1280;
    const height = window.innerHeight || 720;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  requestLock() {
    if (!this.canvas.requestPointerLock) {
      this.unlockedAimMode = true;
      return;
    }
    try {
      const res = this.canvas.requestPointerLock();
      if (res && typeof res.catch === 'function') {
        res.catch(() => {
          this.unlockedAimMode = true;
        });
      }
    } catch {
      this.unlockedAimMode = true;
    }
  }

  exitLock() {
    if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
      try {
        document.exitPointerLock();
      } catch {
        // Ignore
      }
    }
  }

  start({ scenarioConfig, weapon, sensConfig, prefs }) {
    this.stopCleanup();
    this.activeConfig = scenarioConfig;
    this.activeWeapon = weapon;
    this.activeSens = sensConfig;
    this.prefs = prefs;

    const sizeSpec = this.rangeFx.rebuild(
      prefs.mapSize || 'standard',
      prefs.mapTheme || 'sf1_training'
    );
    this.refreshEnvironmentObjects();
    this.activeConfig = {
      ...scenarioConfig,
      laneHalfWidth: sizeSpec.laneHalfWidth,
      maxArenaDepth: Math.abs(sizeSpec.backZ) - 3,
    };

    const stageBounds = {
      minX: -(sizeSpec.halfWidth - 1.0),
      maxX: sizeSpec.halfWidth - 1.0,
      minZ: sizeSpec.backZ + 1.4,
      maxZ: sizeSpec.frontZ - 1.2,
    };

    this.weaponSystem.configure(
      weapon,
      sensConfig,
      prefs.showViewmodel !== false,
      Boolean(prefs.infiniteAmmo || scenarioConfig.invincible),
      Boolean(scenarioConfig.pureAim),
      Boolean(prefs.freeWalk),
      stageBounds
    );
    this.stats = this.createEmptySessionStats();
    this.stats.timeLeftSec = scenarioConfig.durationSec;

    this.spawnInitialTargets();
    this.running = true;
    this.paused = false;
    this.lastFrameTime = performance.now();
    this.audio.playBeep(true);
    this.requestLock();

    const loop = (now) => {
      if (!this.running) return;
      this.rafId = requestAnimationFrame(loop);
      const rawDt = (now - this.lastFrameTime) / 1000;
      this.lastFrameTime = now;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));

      this.fpsAccum += rawDt;
      this.fpsFrames++;
      if (this.fpsAccum >= 0.4) {
        this.fpsCounter = Math.round(this.fpsFrames / this.fpsAccum);
        this.fpsAccum = 0;
        this.fpsFrames = 0;
      }

      if (!this.paused) {
        this.step(dt);
      }
      this.renderer.render(this.scene, this.camera);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  updateLiveSettings({ weapon, sensConfig, prefs }) {
    if (weapon) {
      this.activeWeapon = weapon;
      this.weaponSystem.weapon = weapon;
      if (this.weaponSystem.ammo > weapon.magSize) {
        this.weaponSystem.ammo = weapon.magSize;
      }
    }
    if (sensConfig) {
      this.activeSens = sensConfig;
      this.weaponSystem.sensConfig = sensConfig;
    }
    if (prefs) {
      this.prefs = prefs;
      this.weaponSystem.viewmodelGroup.visible = prefs.showViewmodel !== false;
      this.weaponSystem.infiniteAmmo = Boolean(prefs.infiniteAmmo);
      this.weaponSystem.freeWalk = Boolean(prefs.freeWalk);
    }
  }

  refreshEnvironmentObjects() {
    this.environmentObjects = [];
    this.scene.traverse((obj) => {
      if (obj.isMesh && obj.userData.isEnvironment) {
        this.environmentObjects.push(obj);
      }
    });
  }

  spawnInitialTargets() {
    const count = this.activeConfig.targetCount || 2;
    for (let i = 0; i < count; i++) {
      this.spawnOneTarget();
    }
  }

  spawnOneTarget() {
    const cfg = this.activeConfig;
    const maxDepth = cfg.maxArenaDepth || 42;
    const minD = Math.min(cfg.minDistance || 10, maxDepth - 2);
    const maxD = Math.min(Math.max(minD, cfg.maxDistance || 26), maxDepth);

    // Pick a non-overlapping lane position scaled to map width
    const xSpan = Math.max(5.5, (cfg.laneHalfWidth || 10.5) - 0.8);
    let bestX = (Math.random() * 2 - 1) * xSpan;
    let bestZ = -(minD + Math.random() * (maxD - minD));
    for (let attempt = 0; attempt < 24; attempt++) {
      const candX = (Math.random() * 2 - 1) * xSpan;
      const candZ = -(minD + Math.random() * (maxD - minD));
      const tooClose = this.targets.some(
        (t) => t.alive && Math.hypot(t.pos.x - candX, t.pos.z - candZ) < 2.0
      );
      if (!tooClose) {
        bestX = candX;
        bestZ = candZ;
        break;
      }
    }

    const useKovaakOrb =
      cfg.botStyle === 'kovaak_orb' ||
      (!cfg.botStyle && String(cfg.movementMode || '').startsWith('kovaak_'));
    const target = useKovaakOrb
      ? new KovaakTarget(this.nextTargetId++, cfg)
      : new SoldierTarget(this.nextTargetId++, cfg);
    target.spawnAt(bestX, bestZ);
    this.scene.add(target.root);
    this.targets.push(target);
  }

  step(dt) {
    this.stats.elapsedSec += dt;
    this.stats.timeLeftSec = Math.max(0, this.activeConfig.durationSec - this.stats.elapsedSec);

    for (const target of this.targets) {
      target.update(dt, this.weaponSystem.playerPos);
    }

    this.weaponSystem.update(
      dt,
      this.keys,
      this.targets,
      this.environmentObjects,
      (shot) => this.handleShot(shot)
    );

    this.rangeFx.updateEffects(dt);

    // KovaaK's 1-Orb Hover Tracking: stay mouse on the 1 moving orb continuously
    if (this.activeConfig.hoverTrack) {
      const origin = this.camera.position.clone();
      const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
      this.trackRaycaster.set(origin, forward);
      this.trackRaycaster.far = 120;
      const hitboxMeshes = [];
      for (const t of this.targets) {
        if (t.alive) hitboxMeshes.push(...t.hitboxes);
      }
      const hits = this.trackRaycaster.intersectObjects(hitboxMeshes, false);
      const onTarget = hits.length > 0;
      this.stats.isOnTarget = onTarget;
      this.stats.trackingTimeSec += dt;

      for (const t of this.targets) {
        if (typeof t.setTrackingHighlight === 'function') {
          t.setTrackingHighlight(onTarget && hits[0].object.userData.targetId === t.id);
        }
      }

      if (onTarget) {
        this.stats.onTargetTimeSec += dt;
        this.stats.hoverTickAccum += dt;
        if (this.stats.hoverTickAccum >= 0.1) {
          this.stats.hoverTickAccum -= 0.1;
          this.stats.score += 35;
          if (!this.weaponSystem.triggerHeld) {
            this.stats.hits++;
            this.stats.shotsFired++;
            this.stats.headshots++;
            this.stats.damage += 25;
            this.stats.streak++;
            this.stats.maxStreak = Math.max(this.stats.maxStreak, this.stats.streak);
          }
        }
      } else {
        this.stats.streak = 0;
        this.stats.hoverTickAccum = 0;
      }
    }

    if (this.callbacks.onHudUpdate) {
      this.callbacks.onHudUpdate({
        stats: this.buildSummaryStats(),
        ammo: this.weaponSystem.ammo,
        magSize: this.activeWeapon.magSize,
        infiniteAmmo: this.weaponSystem.infiniteAmmo,
        isReloading: this.weaponSystem.isReloading,
        reloadTimer: this.weaponSystem.reloadTimer,
        spreadDeg: this.weaponSystem.getCurrentSpreadDeg(),
        recoilPitchDeg: this.weaponSystem.recoilPitchDeg,
        isAds: this.weaponSystem.isAds,
        isKJumping: this.weaponSystem.isPlayerKJumping,
        pureAim: this.weaponSystem.pureAim,
        freeWalk: this.weaponSystem.freeWalk,
        hoverTrack: Boolean(this.activeConfig.hoverTrack),
        isOnTarget: this.stats.isOnTarget,
        fps: this.fpsCounter,
      });
    }

    if (this.stats.timeLeftSec <= 0) {
      this.finishSession();
    }
  }

  handleShot({ muzzleWorld, endPoint, hitResult }) {
    this.stats.shotsFired++;
    const isHeadshot = hitResult?.hit && hitResult.zone === 'head';

    if (this.prefs?.showTracers !== false) {
      this.rangeFx.spawnTracer(muzzleWorld, endPoint, isHeadshot);
    }

    if (hitResult?.hit) {
      const { target, zone, point } = hitResult;
      const hsOnly = Boolean(this.activeConfig.headshotOnly);

      if (hsOnly && zone !== 'head') {
        this.audio.playHit(false, true);
        this.rangeFx.spawnImpact(point, '#7ea8cc');
        this.stats.streak = 0;
        if (this.callbacks.onHitMarker) {
          this.callbacks.onHitMarker({ hit: false, armored: true });
        }
        return;
      }

      this.stats.hits++;
      if (!target.firstHitRecorded) {
        target.firstHitRecorded = true;
        const reactMs = Math.max(80, Math.round(performance.now() - target.spawnTime));
        this.stats.reactionTimesMs.push(reactMs);
      }

      let dmg = this.activeWeapon.damageBody;
      if (zone === 'head') {
        dmg = this.activeWeapon.damageHead;
        this.stats.headshots++;
      } else if (zone === 'limb') {
        dmg = this.activeWeapon.damageLimb;
      }

      const { killed, damageApplied } = target.applyDamage(dmg, zone === 'head');
      this.stats.damage += Math.round(damageApplied);
      this.stats.streak++;
      this.stats.maxStreak = Math.max(this.stats.maxStreak, this.stats.streak);

      // Score formula rewards accuracy, headshots, and kills
      this.stats.score += zone === 'head' ? 150 : 60;
      if (killed) {
        this.stats.kills++;
        this.stats.score += zone === 'head' ? 250 : 150;
        this.scene.remove(target.root);
        this.targets = this.targets.filter((t) => t.id !== target.id);
        this.spawnOneTarget();
      }

      this.audio.playHit(zone === 'head', false);
      this.rangeFx.spawnImpact(point, zone === 'head' ? '#ff3b30' : '#ffaa33');

      if (this.callbacks.onHitMarker) {
        this.callbacks.onHitMarker({ hit: true, headshot: zone === 'head', killed });
      }
    } else {
      this.stats.streak = 0;
      if (hitResult?.envPoint) {
        this.rangeFx.spawnImpact(hitResult.envPoint, '#8ea4b8');
      }
    }
  }

  buildSummaryStats() {
    const acc =
      this.activeConfig?.hoverTrack && this.stats.trackingTimeSec > 0
        ? Math.round((this.stats.onTargetTimeSec / this.stats.trackingTimeSec) * 1000) / 10
        : this.stats.shotsFired > 0
        ? Math.round((this.stats.hits / this.stats.shotsFired) * 1000) / 10
        : 0;
    const hsPct =
      this.stats.hits > 0
        ? Math.round((this.stats.headshots / this.stats.hits) * 1000) / 10
        : 0;
    const elapsedMin = Math.max(1 / 60, this.stats.elapsedSec / 60);
    const kpm = Math.round((this.stats.kills / elapsedMin) * 10) / 10;
    const avgReactionMs =
      this.stats.reactionTimesMs.length > 0
        ? Math.round(
            this.stats.reactionTimesMs.reduce((a, b) => a + b, 0) /
              this.stats.reactionTimesMs.length
          )
        : 0;

    return {
      ...this.stats,
      accuracyPct: acc,
      headshotPct: hsPct,
      kpm,
      avgReactionMs,
    };
  }

  pause() {
    if (!this.running || this.paused) return;
    this.paused = true;
    this.weaponSystem.setTrigger(false);
    this.weaponSystem.setAds(false);
    this.exitLock();
    if (this.callbacks.onPauseChange) this.callbacks.onPauseChange(true);
  }

  resume() {
    if (!this.running || !this.paused) return;
    this.paused = false;
    this.lastFrameTime = performance.now();
    this.requestLock();
    if (this.callbacks.onPauseChange) this.callbacks.onPauseChange(false);
  }

  finishSession(aborted = false) {
    const summary = this.buildSummaryStats();
    this.stopCleanup();
    this.exitLock();
    if (!aborted) {
      this.audio.playBeep(false);
    }
    if (this.callbacks.onFinish) {
      this.callbacks.onFinish(summary, aborted);
    }
  }

  stopCleanup() {
    this.running = false;
    this.paused = false;
    this.unlockedAimMode = false;
    this.lastMousePos = null;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.weaponSystem.setTrigger(false);
    this.weaponSystem.setAds(false);
    for (const t of this.targets) {
      this.scene.remove(t.root);
    }
    this.targets = [];
    this.rangeFx.clearEffects();
  }
}
