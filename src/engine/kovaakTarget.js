import * as THREE from '../../vendor/three/three.module.js';

const ORB_PALETTES = {
  kovaak_grid: {
    core: '#ff3b5c',
    emissive: '#7a0d22',
    ring: '#ffd166',
  },
  kovaak_track: {
    core: '#00e5ff',
    emissive: '#005166',
    ring: '#80f3ff',
  },
  kovaak_switch: {
    core: '#a855f7',
    emissive: '#431470',
    ring: '#e9d5ff',
  },
};

export class KovaakTarget {
  constructor(id, config) {
    this.id = id;
    this.config = config;
    this.maxHp = config.targetHp || 100;
    this.hp = this.maxHp;
    this.alive = true;
    this.spawnTime = performance.now();
    this.firstHitRecorded = false;

    this.root = new THREE.Group();
    this.hitboxes = [];

    const mode = config.movementMode || 'kovaak_grid';
    this.palette = ORB_PALETTES[mode] || ORB_PALETTES.kovaak_track;
    this.radius = config.orbRadius || (mode === 'kovaak_grid' ? 0.34 : 0.42);
    this.isHighlighted = false;

    this.buildOrbMesh();
    if (this.maxHp > 35 && !config.invincible) {
      this.buildHealthBar();
    }

    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.baseY = 2.0;
    this.baseZ = -18;
    const defaultHalf = mode === 'kovaak_grid' ? 7.2 : 10.0;
    this.laneHalfWidth = config.laneHalfWidth ? Math.min(config.laneHalfWidth, mode === 'kovaak_grid' ? config.laneHalfWidth * 0.78 : config.laneHalfWidth) : defaultHalf;
    this.strafeDir = Math.random() < 0.5 ? -1 : 1;
    this.verticalDir = Math.random() < 0.5 ? -1 : 1;
    this.strafeTimer = 0.4 + Math.random() * 0.9;
    this.verticalTimer = 0.6 + Math.random() * 1.1;
    this.phase = Math.random() * Math.PI * 2;
    this.hitFlashTimer = 0;
  }

  buildOrbMesh() {
    this.coreMat = new THREE.MeshStandardMaterial({
      color: this.palette.core,
      emissive: this.palette.emissive,
      roughness: 0.25,
      metalness: 0.15,
    });
    this.coreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(this.radius, 20, 16),
      this.coreMat
    );
    this.coreMesh.castShadow = true;
    this.coreMesh.userData.targetId = this.id;
    this.coreMesh.userData.hitboxZone = 'head'; // Orbs score clean precision hits
    this.hitboxes.push(this.coreMesh);
    this.root.add(this.coreMesh);

    const ringGeo = new THREE.TorusGeometry(this.radius * 1.24, 0.025, 8, 28);
    const ringMat = new THREE.MeshBasicMaterial({
      color: this.palette.ring,
      transparent: true,
      opacity: 0.72,
    });
    this.ringMesh = new THREE.Mesh(ringGeo, ringMat);
    this.root.add(this.ringMesh);
  }

  buildHealthBar() {
    this.hpGroup = new THREE.Group();
    this.hpGroup.position.set(0, this.radius + 0.32, 0);

    const bgMat = new THREE.MeshBasicMaterial({ color: '#0c1219', side: THREE.DoubleSide });
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.075), bgMat);
    this.hpGroup.add(bg);

    this.hpFillMat = new THREE.MeshBasicMaterial({ color: '#00e5ff', side: THREE.DoubleSide });
    this.hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.045), this.hpFillMat);
    this.hpFill.position.z = 0.005;
    this.hpGroup.add(this.hpFill);

    this.root.add(this.hpGroup);
  }

  spawnAt(x, z, yOverride = null) {
    const mode = this.config.movementMode || 'kovaak_grid';
    const y =
      typeof yOverride === 'number'
        ? yOverride
        : mode === 'kovaak_lr'
        ? 1.72
        : mode === 'kovaak_grid'
        ? 1.15 + Math.random() * 2.85
        : 1.45 + Math.random() * 2.1;

    this.pos.set(x, y, z);
    this.baseY = y;
    this.baseZ = z;
    this.vel.set(0, 0, 0);
    this.hp = this.maxHp;
    this.alive = true;
    this.spawnTime = performance.now();
    this.firstHitRecorded = false;
    this.root.position.copy(this.pos);
    this.updateHealthBar();
  }

  setTrackingHighlight(active) {
    this.isHighlighted = Boolean(active);
  }

  applyDamage(amount, isHeadshot) {
    if (!this.alive) return { killed: false, damageApplied: 0 };
    if (this.config.invincible) {
      this.hitFlashTimer = 0.06;
      return { killed: false, damageApplied: amount };
    }
    const applied = Math.min(this.hp, amount);
    this.hp = Math.max(0, this.hp - amount);
    this.hitFlashTimer = isHeadshot ? 0.1 : 0.08;
    this.updateHealthBar();
    if (this.hp <= 0) {
      this.alive = false;
      return { killed: true, damageApplied: applied };
    }
    return { killed: false, damageApplied: applied };
  }

  updateHealthBar() {
    if (!this.hpFill) return;
    const ratio = Math.max(0, Math.min(1, this.hp / this.maxHp));
    this.hpFill.scale.x = Math.max(0.001, ratio);
    this.hpFill.position.x = -0.34 * (1 - ratio);
    if (ratio > 0.55) {
      this.hpFillMat.color.set('#00e5ff');
    } else if (ratio > 0.25) {
      this.hpFillMat.color.set('#ffb020');
    } else {
      this.hpFillMat.color.set('#ff453a');
    }
  }

  update(dt, playerPos) {
    if (!this.alive) return;

    const mode = this.config.movementMode || 'kovaak_grid';
    const strafeSpeed = this.config.strafeSpeed ?? 5.5;

    this.phase += dt * 2.4;

    if (mode === 'kovaak_grid' || mode === 'static') {
      // Stationary floating orb with gentle ring spin
      this.vel.set(0, 0, 0);
    } else if (mode === 'kovaak_lr') {
      // Classic KovaaK's 1-object Left <-> Right smooth strafe tracking
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) {
        this.strafeDir = -this.strafeDir;
        this.strafeTimer = 0.9 + Math.random() * 1.4;
      }

      const targetVx = this.strafeDir * strafeSpeed;
      this.vel.x += (targetVx - this.vel.x) * Math.min(1, 10 * dt);
      this.vel.y = 0;
      this.vel.z = 0;
      this.pos.x += this.vel.x * dt;
      this.pos.y = this.baseY;
      this.pos.z = this.baseZ;

      if (this.pos.x > this.laneHalfWidth) {
        this.pos.x = this.laneHalfWidth;
        this.strafeDir = -1;
        this.vel.x = -Math.abs(this.vel.x);
      } else if (this.pos.x < -this.laneHalfWidth) {
        this.pos.x = -this.laneHalfWidth;
        this.strafeDir = 1;
        this.vel.x = Math.abs(this.vel.x);
      }
    } else if (mode === 'kovaak_track' || mode === 'kovaak_switch') {
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) {
        this.strafeDir = Math.random() < 0.7 ? -this.strafeDir : this.strafeDir;
        this.strafeTimer = (mode === 'kovaak_track' ? 0.55 : 0.4) + Math.random() * 0.95;
      }

      this.verticalTimer -= dt;
      if (this.verticalTimer <= 0) {
        this.verticalDir = -this.verticalDir;
        this.verticalTimer = 0.55 + Math.random() * 0.85;
      }

      const targetVx = this.strafeDir * strafeSpeed;
      const targetVy = this.verticalDir * (strafeSpeed * 0.42);
      const accel = mode === 'kovaak_track' ? 8.5 : 13.5;

      this.vel.x += (targetVx - this.vel.x) * Math.min(1, accel * dt);
      this.vel.y += (targetVy - this.vel.y) * Math.min(1, accel * dt);
      this.vel.z = Math.sin(this.phase * 0.9) * (strafeSpeed * 0.22);

      this.pos.x += this.vel.x * dt;
      this.pos.y += this.vel.y * dt;
      this.pos.z += this.vel.z * dt;

      if (this.pos.x > this.laneHalfWidth) {
        this.pos.x = this.laneHalfWidth;
        this.strafeDir = -1;
        this.vel.x = -Math.abs(this.vel.x);
      } else if (this.pos.x < -this.laneHalfWidth) {
        this.pos.x = -this.laneHalfWidth;
        this.strafeDir = 1;
        this.vel.x = Math.abs(this.vel.x);
      }

      if (this.pos.y > 4.6) {
        this.pos.y = 4.6;
        this.verticalDir = -1;
        this.vel.y = -Math.abs(this.vel.y);
      } else if (this.pos.y < 1.0) {
        this.pos.y = 1.0;
        this.verticalDir = 1;
        this.vel.y = Math.abs(this.vel.y);
      }
    } else {
      // If KovaaK orb style is chosen on another scenario (e.g. strafe/kjump/rush)
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) {
        this.strafeDir = -this.strafeDir;
        this.strafeTimer = 0.45 + Math.random() * 0.75;
      }
      this.vel.x += (this.strafeDir * strafeSpeed - this.vel.x) * Math.min(1, 14 * dt);
      this.pos.x = Math.max(-this.laneHalfWidth, Math.min(this.laneHalfWidth, this.pos.x + this.vel.x * dt));
      this.pos.y = this.baseY + Math.sin(this.phase) * 0.65;
    }

    this.root.position.copy(this.pos);

    const dx = playerPos.x - this.pos.x;
    const dz = playerPos.z - this.pos.z;
    this.root.rotation.y = Math.atan2(dx, dz);

    this.ringMesh.rotation.x = this.phase * 0.6;
    this.ringMesh.rotation.y = this.phase * 0.9;

    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer -= dt;
      this.coreMat.color.set(this.palette.core);
      this.coreMat.emissive.set('#ffffff');
    } else if (this.isHighlighted) {
      this.coreMat.color.set('#34d399');
      this.coreMat.emissive.set('#059669');
    } else {
      this.coreMat.color.set(this.palette.core);
      this.coreMat.emissive.set(this.palette.emissive);
    }
  }
}
