import * as THREE from '../../vendor/three/three.module.js';

function createSf1PatchTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#a4acb5';
  ctx.fillRect(0, 0, 128, 64);
  ctx.strokeStyle = '#1b2028';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 122, 58);

  ctx.fillStyle = '#14171c';
  ctx.font = 'bold 36px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SF-1', 64, 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSf1FaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c89778';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle cheek/jaw shading
  const grad = ctx.createRadialGradient(128, 128, 30, 128, 138, 120);
  grad.addColorStop(0, 'rgba(235, 190, 160, 0.25)');
  grad.addColorStop(1, 'rgba(85, 52, 36, 0.32)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Front face features centered around u = 0.5..0.75 (SphereGeometry front is +Z at u=0.25 or 0.75; we rotate headMesh so u=0.5 faces +Z)
  // Eyebrows
  ctx.fillStyle = '#2d221c';
  ctx.fillRect(92, 98, 26, 6);
  ctx.fillRect(138, 98, 26, 6);

  // Eye sockets & eyes
  ctx.fillStyle = 'rgba(70, 42, 30, 0.35)';
  ctx.fillRect(92, 106, 26, 14);
  ctx.fillRect(138, 106, 26, 14);
  ctx.fillStyle = '#ede6df';
  ctx.fillRect(97, 109, 16, 7);
  ctx.fillRect(143, 109, 16, 7);
  ctx.fillStyle = '#211c1a';
  ctx.fillRect(102, 109, 7, 7);
  ctx.fillRect(147, 109, 7, 7);

  // Nose bridge & shadow
  ctx.fillStyle = 'rgba(110, 68, 48, 0.35)';
  ctx.fillRect(123, 108, 10, 32);
  ctx.fillStyle = 'rgba(85, 50, 34, 0.45)';
  ctx.fillRect(118, 140, 20, 6);

  // Mouth
  ctx.fillStyle = '#8b5748';
  ctx.fillRect(114, 162, 28, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSf1FabricTexture(baseHex, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle fabric weave + tactical fold shading
  for (let i = 0; i < 1400; i++) {
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, y, 2, 3);
  }
  ctx.fillStyle = accentHex;
  ctx.fillRect(122, 0, 12, 256);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(256, 128);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSf1BeltTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1b1f25';
  ctx.fillRect(0, 0, 256, 64);

  // Tactical belt cartridge/rivet studs (Image 2)
  ctx.fillStyle = '#6f7782';
  for (let x = 8; x < 252; x += 14) {
    ctx.fillRect(x, 14, 7, 36);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const SF1_PATCH_MAT = new THREE.MeshBasicMaterial({ map: createSf1PatchTexture() });
const SF1_FACE_MAT = new THREE.MeshStandardMaterial({
  map: createSf1FaceTexture(),
  roughness: 0.72,
  metalness: 0.04,
});
const SF1_BDU_MAT = new THREE.MeshStandardMaterial({
  map: createSf1FabricTexture('#525a62', 'rgba(32, 36, 42, 0.25)'),
  roughness: 0.82,
  metalness: 0.06,
});
const SF1_BELT_MAT = new THREE.MeshStandardMaterial({
  map: createSf1BeltTexture(),
  roughness: 0.68,
  metalness: 0.22,
});

const STYLE_PALETTES = {
  sf1: {
    armor: new THREE.MeshStandardMaterial({ color: '#586068', roughness: 0.78, metalness: 0.08 }),
    uniform: new THREE.MeshStandardMaterial({ color: '#535b63', roughness: 0.84, metalness: 0.06 }),
    kneePad: new THREE.MeshStandardMaterial({ color: '#61624c', roughness: 0.82, metalness: 0.08 }),
    helmet: new THREE.MeshStandardMaterial({ color: '#242b35', roughness: 0.55, metalness: 0.25 }),
    skin: new THREE.MeshStandardMaterial({ color: '#cfa080', roughness: 0.72, metalness: 0.04 }),
    belt: new THREE.MeshStandardMaterial({ color: '#1b1f25', roughness: 0.75, metalness: 0.15 }),
    pouch: new THREE.MeshStandardMaterial({ color: '#7a828b', roughness: 0.78, metalness: 0.1 }),
    gloves: new THREE.MeshStandardMaterial({ color: '#191c22', roughness: 0.72, metalness: 0.12 }),
    visor: new THREE.MeshStandardMaterial({ color: '#1e242c', roughness: 0.6, metalness: 0.2 }),
    plate: new THREE.MeshStandardMaterial({ color: '#4d555d', roughness: 0.8, metalness: 0.08 }),
    boots: new THREE.MeshStandardMaterial({ color: '#14171c', roughness: 0.82, metalness: 0.14 }),
    gunMetal: new THREE.MeshStandardMaterial({ color: '#23262c', roughness: 0.45, metalness: 0.65 }),
    gunAccent: new THREE.MeshStandardMaterial({ color: '#c4962c', roughness: 0.35, metalness: 0.7 }),
  },
  sf: {
    armor: new THREE.MeshStandardMaterial({ color: '#2b394a', roughness: 0.65, metalness: 0.25 }),
    uniform: new THREE.MeshStandardMaterial({ color: '#3b4a3f', roughness: 0.82, metalness: 0.08 }),
    helmet: new THREE.MeshStandardMaterial({ color: '#1e2733', roughness: 0.55, metalness: 0.35 }),
    skin: new THREE.MeshStandardMaterial({ color: '#d3a585', roughness: 0.72, metalness: 0.04 }),
    visor: new THREE.MeshStandardMaterial({
      color: '#00d8ff',
      emissive: '#004e66',
      roughness: 0.25,
      metalness: 0.6,
    }),
    plate: new THREE.MeshStandardMaterial({ color: '#1e2733', roughness: 0.55, metalness: 0.35 }),
    boots: new THREE.MeshStandardMaterial({ color: '#161a20', roughness: 0.85, metalness: 0.1 }),
    gunMetal: new THREE.MeshStandardMaterial({ color: '#15191f', roughness: 0.4, metalness: 0.75 }),
  },
  csgo_ct: {
    armor: new THREE.MeshStandardMaterial({ color: '#1a2738', roughness: 0.62, metalness: 0.22 }),
    uniform: new THREE.MeshStandardMaterial({ color: '#26384e', roughness: 0.78, metalness: 0.1 }),
    helmet: new THREE.MeshStandardMaterial({ color: '#39463c', roughness: 0.6, metalness: 0.25 }),
    skin: new THREE.MeshStandardMaterial({ color: '#1c2026', roughness: 0.8, metalness: 0.05 }),
    visor: new THREE.MeshStandardMaterial({
      color: '#88c5e8',
      emissive: '#17384d',
      roughness: 0.22,
      metalness: 0.55,
    }),
    plate: new THREE.MeshStandardMaterial({ color: '#131b26', roughness: 0.58, metalness: 0.28 }),
    boots: new THREE.MeshStandardMaterial({ color: '#12151a', roughness: 0.85, metalness: 0.1 }),
    gunMetal: new THREE.MeshStandardMaterial({ color: '#171b22', roughness: 0.42, metalness: 0.75 }),
  },
  csgo_t: {
    armor: new THREE.MeshStandardMaterial({ color: '#333834', roughness: 0.78, metalness: 0.1 }),
    uniform: new THREE.MeshStandardMaterial({ color: '#7a684d', roughness: 0.86, metalness: 0.05 }),
    helmet: new THREE.MeshStandardMaterial({ color: '#232629', roughness: 0.85, metalness: 0.05 }),
    skin: new THREE.MeshStandardMaterial({ color: '#c89b79', roughness: 0.72, metalness: 0.04 }),
    visor: new THREE.MeshStandardMaterial({
      color: '#7a2c24',
      emissive: '#220b08',
      roughness: 0.75,
      metalness: 0.1,
    }),
    plate: new THREE.MeshStandardMaterial({ color: '#262422', roughness: 0.7, metalness: 0.15 }),
    boots: new THREE.MeshStandardMaterial({ color: '#201b16', roughness: 0.85, metalness: 0.08 }),
    gunMetal: new THREE.MeshStandardMaterial({ color: '#3a2718', roughness: 0.55, metalness: 0.45 }),
  },
};

function resolveBotStyle(requested) {
  if (requested === 'csgo_mixed') {
    return Math.random() < 0.5 ? 'csgo_ct' : 'csgo_t';
  }
  if (requested === 'csgo_ct' || requested === 'csgo_t' || requested === 'sf1') {
    return requested;
  }
  return 'sf';
}

export class SoldierTarget {
  constructor(id, config) {
    this.id = id;
    this.config = config;
    this.botStyle = resolveBotStyle(config.botStyle || config.defaultBotStyle || 'sf');
    this.palette = STYLE_PALETTES[this.botStyle] || STYLE_PALETTES.sf;
    this.maxHp = config.targetHp || 100;
    this.hp = this.maxHp;
    this.alive = true;
    this.spawnTime = performance.now();
    this.firstHitRecorded = false;

    this.root = new THREE.Group();
    this.bodyRig = new THREE.Group();
    this.root.add(this.bodyRig);

    this.hitboxes = [];
    this.leftKneePivot = null;
    this.rightKneePivot = null;
    if (this.botStyle === 'sf1') {
      this.buildSf1Mesh();
    } else {
      this.buildSoldierMesh();
    }
    this.buildHealthBar();

    // Movement & AI state (K-Jump + CS:GO Counter-Strafe)
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.baseZ = -18;
    this.laneHalfWidth = config.laneHalfWidth || 10.5;
    this.grounded = true;
    this.crouchTuck = 0; // 0 = standing, 1 = crouch/mid-air tuck
    this.strafeDir = Math.random() < 0.5 ? -1 : 1;
    this.rushDir = 1;
    this.strafeTimer = 0.45 + Math.random() * 0.9;
    this.jumpCooldown = 0.35 + Math.random() * 0.8;
    this.kJumpPhase = Math.random() * Math.PI * 2;
    this.csgoPhase = 'peek'; // 'peek' | 'stop'
    this.csgoPhaseTimer = 0.35 + Math.random() * 0.4;
    this.csgoCrouching = false;
    this.hitFlashTimer = 0;
    this.animCycle = Math.random() * Math.PI * 2;
  }

  registerPart(mesh, zone) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.targetId = this.id;
    mesh.userData.hitboxZone = zone; // 'head' | 'body' | 'limb'
    this.hitboxes.push(mesh);
    return mesh;
  }

  buildSf1Mesh() {
    const mats = this.palette;

    // 1. Articulated Legs (Hip -> Thigh -> Knee Joint w/ Olive Knee Pad -> Shin -> Combat Boot)
    this.leftLegPivot = new THREE.Group();
    this.leftLegPivot.position.set(-0.15, 0.88, 0);
    this.bodyRig.add(this.leftLegPivot);

    this.rightLegPivot = new THREE.Group();
    this.rightLegPivot.position.set(0.15, 0.88, 0);
    this.bodyRig.add(this.rightLegPivot);

    this.leftKneePivot = new THREE.Group();
    this.leftKneePivot.position.set(0, -0.43, 0);
    this.leftLegPivot.add(this.leftKneePivot);

    this.rightKneePivot = new THREE.Group();
    this.rightKneePivot.position.set(0, -0.43, 0);
    this.rightLegPivot.add(this.rightKneePivot);

    const thighGeo = new THREE.CylinderGeometry(0.112, 0.092, 0.44, 12);
    const shinGeo = new THREE.CylinderGeometry(0.092, 0.082, 0.36, 12);
    const kneeCapGeo = new THREE.SphereGeometry(0.094, 12, 10);
    const padGeo = new THREE.CylinderGeometry(0.098, 0.092, 0.145, 12, 1, false, -0.9, 1.8);

    const buildLeg = (hipPivot, kneePivot, sideSign) => {
      const thigh = this.registerPart(new THREE.Mesh(thighGeo, SF1_BDU_MAT), 'limb');
      thigh.position.y = -0.22;
      hipPivot.add(thigh);

      const knee = this.registerPart(new THREE.Mesh(kneeCapGeo, mats.uniform), 'limb');
      kneePivot.add(knee);

      const kneePad = this.registerPart(new THREE.Mesh(padGeo, mats.kneePad), 'limb');
      kneePad.position.set(0, -0.01, 0.014);
      kneePivot.add(kneePad);

      const shin = this.registerPart(new THREE.Mesh(shinGeo, SF1_BDU_MAT), 'limb');
      shin.position.y = -0.2;
      kneePivot.add(shin);

      // Laced tactical combat boot (shaft + sole + rounded toe)
      const ankle = this.registerPart(
        new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.078, 0.12, 10), mats.boots),
        'limb'
      );
      ankle.position.set(0, -0.37, 0);
      const sole = this.registerPart(
        new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.075, 0.25), mats.boots),
        'limb'
      );
      sole.position.set(0, -0.43, 0.045);
      const toe = this.registerPart(
        new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), mats.boots),
        'limb'
      );
      toe.scale.set(1.0, 0.62, 1.15);
      toe.position.set(0, -0.425, 0.155);
      kneePivot.add(ankle, sole, toe);

      // Slight natural outward combat stance angle
      hipPivot.rotation.z = sideSign * 0.06;
    };

    buildLeg(this.leftLegPivot, this.leftKneePivot, -1);
    buildLeg(this.rightLegPivot, this.rightKneePivot, 1);

    // 2. Upper Body (Pelvis, Flared BDU Jacket Skirt, Studded Utility Belt, Pouches, Canteen, Chest, Collar)
    this.upperBody = new THREE.Group();
    this.upperBody.position.set(0, 0.88, 0);
    this.bodyRig.add(this.upperBody);

    const pelvis = this.registerPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.215, 0.18, 14), SF1_BDU_MAT),
      'body'
    );
    pelvis.scale.set(1.12, 1, 0.72);
    pelvis.position.y = 0.06;
    this.upperBody.add(pelvis);

    // Flared lower jacket skirt over belt (signature SF-1 silhouette)
    const jacketSkirt = this.registerPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.235, 0.22, 16), SF1_BDU_MAT),
      'body'
    );
    jacketSkirt.scale.set(1.12, 1, 0.74);
    jacketSkirt.position.y = 0.18;
    this.upperBody.add(jacketSkirt);

    // Tapered chest / upper torso
    const chest = this.registerPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.185, 0.44, 16), SF1_BDU_MAT),
      'body'
    );
    chest.scale.set(1.15, 1, 0.72);
    chest.position.y = 0.45;
    this.upperBody.add(chest);

    // Shoulders
    for (const sx of [-0.25, 0.25]) {
      const shoulder = this.registerPart(
        new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), SF1_BDU_MAT),
        'body'
      );
      shoulder.position.set(sx, 0.61, 0);
      this.upperBody.add(shoulder);
    }

    // Studded waist belt + tilted front ammo pouches + back hip canteen (Image 2)
    const belt = this.registerPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.208, 0.075, 18), SF1_BELT_MAT),
      'body'
    );
    belt.scale.set(1.12, 1, 0.76);
    belt.position.y = 0.24;
    this.upperBody.add(belt);

    const pouchL = this.registerPart(
      new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.15, 0.072), mats.pouch),
      'body'
    );
    pouchL.position.set(-0.145, 0.26, 0.155);
    pouchL.rotation.set(-0.15, -0.25, 0.12);

    const pouchR = this.registerPart(
      new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.15, 0.072), mats.pouch),
      'body'
    );
    pouchR.position.set(0.105, 0.25, 0.165);
    pouchR.rotation.set(-0.12, 0.18, -0.08);

    const canteen = this.registerPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.15, 10), mats.pouch),
      'body'
    );
    canteen.scale.set(1.0, 1.0, 0.72);
    canteen.position.set(-0.18, 0.25, -0.155);
    canteen.rotation.set(0.18, 0.35, 0.25);

    // Collar + neck
    const collar = this.registerPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.075, 12), mats.uniform),
      'body'
    );
    collar.position.set(0, 0.68, 0);
    const neck = this.registerPart(
      new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.076, 0.1, 10), mats.skin),
      'head'
    );
    neck.position.set(0, 0.72, 0);
    this.upperBody.add(pouchL, pouchR, canteen, collar, neck);

    // 3. Head + Detailed Face + Dark PASGT Helmet + "SF-1" Front Badge + Chin Strap
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 0.83, 0.02);
    this.upperBody.add(this.headGroup);

    const headMesh = this.registerPart(
      new THREE.Mesh(new THREE.SphereGeometry(0.138, 18, 14), SF1_FACE_MAT),
      'head'
    );
    headMesh.scale.set(0.92, 1.08, 0.98);
    // Rotate sphere so canvas face center (u=0.5) aims directly forward (+Z)
    headMesh.rotation.y = -Math.PI / 2;
    this.headGroup.add(headMesh);

    // PASGT Helmet dome + flared side/back rim
    const helmetDome = this.registerPart(
      new THREE.Mesh(
        new THREE.SphereGeometry(0.168, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
        mats.helmet
      ),
      'head'
    );
    helmetDome.position.set(0, 0.025, -0.008);
    helmetDome.scale.set(1.02, 1.0, 1.08);

    const helmetBrim = this.registerPart(
      new THREE.Mesh(
        new THREE.CylinderGeometry(0.172, 0.186, 0.052, 18, 1, true),
        mats.helmet
      ),
      'head'
    );
    helmetBrim.position.set(0, 0.015, -0.01);
    helmetBrim.scale.set(1.02, 1, 1.08);

    const patch = this.registerPart(
      new THREE.Mesh(new THREE.PlaneGeometry(0.125, 0.062), SF1_PATCH_MAT),
      'head'
    );
    patch.position.set(0, 0.068, 0.173);
    patch.rotation.x = -0.18;

    // Chin strap looping from sides of helmet under the chin
    const strap = this.registerPart(
      new THREE.Mesh(
        new THREE.TorusGeometry(0.135, 0.011, 6, 16, Math.PI),
        mats.belt
      ),
      'head'
    );
    strap.rotation.set(Math.PI * 0.68, 0, Math.PI);
    strap.position.set(0, -0.015, 0.02);

    this.headGroup.add(helmetDome, helmetBrim, patch, strap);

    // 4. Articulated Shoulders -> Upper Arms -> Forearms -> Black Gloves -> Gold/Black FAMAS Rifle
    this.leftArmPivot = new THREE.Group();
    this.leftArmPivot.position.set(-0.25, 0.6, 0);
    this.upperBody.add(this.leftArmPivot);

    this.rightArmPivot = new THREE.Group();
    this.rightArmPivot.position.set(0.25, 0.6, 0);
    this.upperBody.add(this.rightArmPivot);

    const upperArmGeo = new THREE.CylinderGeometry(0.072, 0.064, 0.28, 10);
    const forearmGeo = new THREE.CylinderGeometry(0.062, 0.05, 0.26, 10);
    const elbowGeo = new THREE.SphereGeometry(0.064, 10, 8);
    const gloveGeo = new THREE.CapsuleGeometry(0.044, 0.05, 6, 8);

    // Left arm reaching across to support front handguard
    const lUpper = this.registerPart(new THREE.Mesh(upperArmGeo, SF1_BDU_MAT), 'limb');
    lUpper.position.set(0.04, -0.11, 0.07);
    lUpper.rotation.set(-0.55, 0, 0.35);

    const lElbow = this.registerPart(new THREE.Mesh(elbowGeo, SF1_BDU_MAT), 'limb');
    lElbow.position.set(0.08, -0.21, 0.14);

    const lFore = this.registerPart(new THREE.Mesh(forearmGeo, SF1_BDU_MAT), 'limb');
    lFore.position.set(0.16, -0.15, 0.26);
    lFore.rotation.set(-Math.PI * 0.42, 0, 0.65);

    const lGlove = this.registerPart(new THREE.Mesh(gloveGeo, mats.gloves), 'limb');
    lGlove.position.set(0.24, -0.1, 0.36);
    lGlove.rotation.x = Math.PI * 0.48;
    this.leftArmPivot.add(lUpper, lElbow, lFore, lGlove);

    // Right arm tucked at grip/stock
    const rUpper = this.registerPart(new THREE.Mesh(upperArmGeo, SF1_BDU_MAT), 'limb');
    rUpper.position.set(-0.02, -0.12, 0.05);
    rUpper.rotation.set(-0.42, 0, -0.22);

    const rElbow = this.registerPart(new THREE.Mesh(elbowGeo, SF1_BDU_MAT), 'limb');
    rElbow.position.set(-0.05, -0.23, 0.1);

    const rFore = this.registerPart(new THREE.Mesh(forearmGeo, SF1_BDU_MAT), 'limb');
    rFore.position.set(-0.12, -0.16, 0.21);
    rFore.rotation.set(-Math.PI * 0.38, 0, -0.62);

    const rGlove = this.registerPart(new THREE.Mesh(gloveGeo, mats.gloves), 'limb');
    rGlove.position.set(-0.18, -0.11, 0.28);
    rGlove.rotation.x = Math.PI * 0.45;
    this.rightArmPivot.add(rUpper, rElbow, rFore, rGlove);

    // Gold/Black FAMAS bullpup rifle held across upper chest (Image 2)
    const famasGroup = new THREE.Group();
    famasGroup.position.set(0.03, 0.49, 0.26);
    famasGroup.rotation.y = 0.06;

    const famasBody = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.095, 0.56), mats.gunMetal);
    famasBody.position.set(0, 0, 0.06);
    const famasHandleTop = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.026, 0.38), mats.gunAccent);
    famasHandleTop.position.set(0, 0.088, 0.08);
    const famasPostF = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.05, 0.036), mats.gunAccent);
    famasPostF.position.set(0, 0.058, 0.24);
    const famasPostR = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.05, 0.036), mats.gunAccent);
    famasPostR.position.set(0, 0.058, -0.08);
    const famasBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.013, 0.26, 8),
      mats.gunMetal
    );
    famasBarrel.rotation.x = Math.PI / 2;
    famasBarrel.position.set(0, 0.015, 0.44);
    const famasTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.05, 8),
      mats.gunAccent
    );
    famasTip.rotation.x = Math.PI / 2;
    famasTip.position.set(0, 0.015, 0.57);

    famasGroup.add(famasBody, famasHandleTop, famasPostF, famasPostR, famasBarrel, famasTip);
    this.upperBody.add(famasGroup);
  }

  buildSoldierMesh() {
    const mats = this.palette;
    const isSf1 = this.botStyle === 'sf1';
    const isCsgoCt = this.botStyle === 'csgo_ct';
    const isCsgoT = this.botStyle === 'csgo_t';

    // Feet / Legs pivots at hip height (0.86m)
    this.leftLegPivot = new THREE.Group();
    this.leftLegPivot.position.set(-0.14, 0.86, 0);
    this.bodyRig.add(this.leftLegPivot);

    this.rightLegPivot = new THREE.Group();
    this.rightLegPivot.position.set(0.14, 0.86, 0);
    this.bodyRig.add(this.rightLegPivot);

    const thighGeo = new THREE.BoxGeometry(0.19, 0.44, 0.21);
    const shinGeo = new THREE.BoxGeometry(0.17, 0.36, 0.19);

    const lThigh = this.registerPart(new THREE.Mesh(thighGeo, mats.uniform), 'limb');
    lThigh.position.y = -0.22;
    const lShin = this.registerPart(new THREE.Mesh(shinGeo, isSf1 ? mats.uniform : mats.boots), 'limb');
    lShin.position.y = -0.58;
    this.leftLegPivot.add(lThigh, lShin);

    const rThigh = this.registerPart(new THREE.Mesh(thighGeo, mats.uniform), 'limb');
    rThigh.position.y = -0.22;
    const rShin = this.registerPart(new THREE.Mesh(shinGeo, isSf1 ? mats.uniform : mats.boots), 'limb');
    rShin.position.y = -0.58;
    this.rightLegPivot.add(rThigh, rShin);

    if (isSf1) {
      // Olive-grey knee pads & black combat boots matching Image 2
      const kneeGeo = new THREE.BoxGeometry(0.17, 0.14, 0.08);
      const lKnee = this.registerPart(new THREE.Mesh(kneeGeo, mats.kneePad), 'limb');
      lKnee.position.set(0, -0.42, 0.1);
      const rKnee = this.registerPart(new THREE.Mesh(kneeGeo, mats.kneePad), 'limb');
      rKnee.position.set(0, -0.42, 0.1);

      const bootGeo = new THREE.BoxGeometry(0.18, 0.16, 0.26);
      const lBoot = this.registerPart(new THREE.Mesh(bootGeo, mats.boots), 'limb');
      lBoot.position.set(0, -0.78, 0.03);
      const rBoot = this.registerPart(new THREE.Mesh(bootGeo, mats.boots), 'limb');
      rBoot.position.set(0, -0.78, 0.03);
      this.leftLegPivot.add(lKnee, lBoot);
      this.rightLegPivot.add(rKnee, rBoot);
    } else {
      const bootFillGeo = new THREE.BoxGeometry(0.16, 0.1, 0.19);
      const lb = this.registerPart(new THREE.Mesh(bootFillGeo, mats.boots), 'limb');
      lb.position.y = -0.8;
      const rb = this.registerPart(new THREE.Mesh(bootFillGeo, mats.boots), 'limb');
      rb.position.y = -0.8;
      this.leftLegPivot.add(lb);
      this.rightLegPivot.add(rb);
    }

    // Upper torso group (shifts down during K-Jump or CS:GO crouch peek)
    this.upperBody = new THREE.Group();
    this.upperBody.position.set(0, 0.86, 0);
    this.bodyRig.add(this.upperBody);

    const pelvis = this.registerPart(
      new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.18, 0.24), mats.uniform),
      'body'
    );
    pelvis.position.y = 0.08;
    this.upperBody.add(pelvis);

    const chest = this.registerPart(
      new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.28), mats.armor),
      'body'
    );
    chest.position.y = 0.41;
    this.upperBody.add(chest);

    if (isSf1) {
      // Tactical waist belt + front ammo pouches + back hip canteen (Image 2)
      const belt = this.registerPart(
        new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.085, 0.28), mats.belt),
        'body'
      );
      belt.position.y = 0.18;
      const pouchL = this.registerPart(
        new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.08), mats.pouch),
        'body'
      );
      pouchL.position.set(-0.14, 0.2, 0.16);
      const pouchR = this.registerPart(
        new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.08), mats.pouch),
        'body'
      );
      pouchR.position.set(0.11, 0.2, 0.16);
      const canteen = this.registerPart(
        new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.1), mats.pouch),
        'body'
      );
      canteen.position.set(-0.16, 0.21, -0.17);
      this.upperBody.add(belt, pouchL, pouchR, canteen);
    } else {
      // Tactical vest / chest rig
      const plate = this.registerPart(
        new THREE.Mesh(
          new THREE.BoxGeometry(isCsgoCt ? 0.42 : 0.36, 0.3, isCsgoCt ? 0.33 : 0.31),
          mats.plate
        ),
        'body'
      );
      plate.position.set(0, 0.43, 0.01);
      this.upperBody.add(plate);

      if (isCsgoCt) {
        const pack = this.registerPart(
          new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.14), mats.plate),
          'body'
        );
        pack.position.set(0, 0.44, -0.18);
        this.upperBody.add(pack);
      }
    }

    // Head + Helmet / Balaclava + Visor
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 0.79, 0);
    this.upperBody.add(this.headGroup);

    const headMesh = this.registerPart(
      new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), mats.skin),
      'head'
    );
    this.headGroup.add(headMesh);

    if (isSf1) {
      // SF-1 rounded dark tactical helmet with front "SF-1" patch & chin strap (Image 2)
      const helmet = this.registerPart(
        new THREE.Mesh(
          new THREE.SphereGeometry(0.176, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
          mats.helmet
        ),
        'head'
      );
      helmet.position.y = 0.025;
      const brim = this.registerPart(
        new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.186, 0.032, 16), mats.helmet),
        'head'
      );
      brim.position.y = 0.022;

      const patch = this.registerPart(
        new THREE.Mesh(new THREE.PlaneGeometry(0.135, 0.068), SF1_PATCH_MAT),
        'head'
      );
      patch.position.set(0, 0.075, 0.174);

      const strap = this.registerPart(
        new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.04), mats.belt),
        'head'
      );
      strap.position.set(0, -0.095, 0.08);
      this.headGroup.add(helmet, brim, patch, strap);
    } else if (isCsgoT) {
      // Terrorist beanie / headband silhouette
      const cap = this.registerPart(
        new THREE.Mesh(
          new THREE.SphereGeometry(0.155, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
          mats.helmet
        ),
        'head'
      );
      cap.position.y = 0.015;
      const bandMesh = this.registerPart(
        new THREE.Mesh(new THREE.CylinderGeometry(0.154, 0.154, 0.055, 14), mats.visor),
        'head'
      );
      bandMesh.position.y = 0.04;
      this.headGroup.add(cap, bandMesh);
    } else {
      const helmet = this.registerPart(
        new THREE.Mesh(
          new THREE.SphereGeometry(isCsgoCt ? 0.172 : 0.165, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
          mats.helmet
        ),
        'head'
      );
      helmet.position.y = 0.02;
      this.headGroup.add(helmet);

      const visor = this.registerPart(
        new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.065, 0.09), mats.visor),
        'head'
      );
      visor.position.set(0, 0.02, 0.13);
      this.headGroup.add(visor);
    }

    // Arms + Rifle held at ready
    this.leftArmPivot = new THREE.Group();
    this.leftArmPivot.position.set(-0.31, 0.58, 0);
    this.upperBody.add(this.leftArmPivot);

    this.rightArmPivot = new THREE.Group();
    this.rightArmPivot.position.set(0.31, 0.58, 0);
    this.upperBody.add(this.rightArmPivot);

    const armMat = isCsgoT ? mats.armor : mats.uniform;
    const armGeo = new THREE.BoxGeometry(0.14, 0.44, 0.15);
    const lArm = this.registerPart(new THREE.Mesh(armGeo, armMat), 'limb');
    lArm.position.set(0.06, -0.15, 0.16);
    lArm.rotation.set(-Math.PI * 0.4, 0, 0.25);
    this.leftArmPivot.add(lArm);

    const rArm = this.registerPart(new THREE.Mesh(armGeo, armMat), 'limb');
    rArm.position.set(-0.04, -0.15, 0.16);
    rArm.rotation.set(-Math.PI * 0.44, 0, -0.15);
    this.rightArmPivot.add(rArm);

    if (isSf1) {
      // Black tactical gloves + FAMAS bullpup rifle with carry handle & gold accent (Image 2)
      const gloveGeo = new THREE.BoxGeometry(0.11, 0.11, 0.13);
      const lGlove = this.registerPart(new THREE.Mesh(gloveGeo, mats.gloves), 'limb');
      lGlove.position.set(0.14, -0.22, 0.34);
      const rGlove = this.registerPart(new THREE.Mesh(gloveGeo, mats.gloves), 'limb');
      rGlove.position.set(-0.1, -0.22, 0.28);
      this.leftArmPivot.add(lGlove);
      this.rightArmPivot.add(rGlove);

      const famasBody = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.11, 0.62), mats.gunMetal);
      famasBody.position.set(0.05, 0.46, 0.34);
      const famasHandle = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.065, 0.36), mats.gunAccent);
      famasHandle.position.set(0.05, 0.54, 0.36);
      const famasBarrel = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.24), mats.gunAccent);
      famasBarrel.position.set(0.05, 0.48, 0.7);
      this.upperBody.add(famasBody, famasHandle, famasBarrel);
    } else {
      const rifle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.72), mats.gunMetal);
      rifle.position.set(0.12, 0.44, 0.34);
      this.upperBody.add(rifle);
    }
  }

  buildHealthBar() {
    this.hpGroup = new THREE.Group();
    this.hpGroup.position.set(0, 2.02, 0);

    const bgMat = new THREE.MeshBasicMaterial({ color: '#0c1219', side: THREE.DoubleSide });
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.075), bgMat);
    this.hpGroup.add(bg);

    this.hpFillMat = new THREE.MeshBasicMaterial({ color: '#39e58c', side: THREE.DoubleSide });
    this.hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.045), this.hpFillMat);
    this.hpFill.position.z = 0.005;
    this.hpGroup.add(this.hpFill);

    this.root.add(this.hpGroup);
  }

  spawnAt(x, z) {
    this.pos.set(x, 0, z);
    this.baseZ = z;
    this.vel.set(0, 0, 0);
    this.grounded = true;
    this.crouchTuck = 0;
    this.hp = this.maxHp;
    this.alive = true;
    this.spawnTime = performance.now();
    this.firstHitRecorded = false;
    this.root.position.copy(this.pos);
    this.updateHealthBar();
  }

  applyDamage(amount, isHeadshot) {
    if (!this.alive) return { killed: false, damageApplied: 0 };
    const applied = Math.min(this.hp, amount);
    this.hp = Math.max(0, this.hp - amount);
    this.hitFlashTimer = isHeadshot ? 0.16 : 0.1;
    this.updateHealthBar();
    if (this.hp <= 0) {
      this.alive = false;
      return { killed: true, damageApplied: applied };
    }
    return { killed: false, damageApplied: applied };
  }

  updateHealthBar() {
    const ratio = Math.max(0, Math.min(1, this.hp / this.maxHp));
    this.hpFill.scale.x = Math.max(0.001, ratio);
    this.hpFill.position.x = -0.32 * (1 - ratio);
    if (ratio > 0.55) {
      this.hpFillMat.color.set('#39e58c');
    } else if (ratio > 0.25) {
      this.hpFillMat.color.set('#ffb020');
    } else {
      this.hpFillMat.color.set('#ff453a');
    }
  }

  update(dt, playerPos) {
    if (!this.alive) return;

    const mode = this.config.movementMode || 'kjump';
    const strafeSpeed = this.config.strafeSpeed ?? 5.0;
    const kJumpIntensity = this.config.kJumpIntensity ?? 0.85;
    const jumpFrequency = this.config.jumpFrequency ?? 1.3;
    const airStrafeFactor = this.config.airStrafeFactor ?? 0.8;

    // 1. Horizontal AI movement
    if (mode === 'static') {
      this.vel.x = 0;
      this.vel.z = 0;
      this.csgoCrouching = false;
    } else if (mode === 'csgo') {
      // CS:GO Counter-Strafe A-D Peeks + Shot-Stop + Tactical Crouch Peek
      this.csgoPhaseTimer -= dt;
      if (this.csgoPhaseTimer <= 0) {
        if (this.csgoPhase === 'peek') {
          this.csgoPhase = 'stop';
          this.csgoPhaseTimer = 0.22 + Math.random() * 0.28;
          this.csgoCrouching = Math.random() < 0.35;
        } else {
          this.csgoPhase = 'peek';
          this.csgoPhaseTimer = 0.32 + Math.random() * 0.45;
          this.csgoCrouching = Math.random() < 0.15;
          this.strafeDir = Math.random() < 0.78 ? -this.strafeDir : this.strafeDir;
        }
      }

      const speedScalar = this.csgoCrouching ? 0.38 : 1.0;
      const targetVx = this.csgoPhase === 'peek' ? this.strafeDir * strafeSpeed * speedScalar : 0;
      const accel = this.csgoPhase === 'stop' ? 42 : 30;
      this.vel.x += (targetVx - this.vel.x) * Math.min(1, accel * dt);

      // Keep slight depth discipline
      this.kJumpPhase += dt * 1.3;
      const desiredZ = this.baseZ + Math.sin(this.kJumpPhase) * 0.5;
      this.vel.z = (desiredZ - this.pos.z) * 2.0;
    } else {
      this.csgoCrouching = false;
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) {
        // K-Jump AI switches strafe direction aggressively right before or during hops
        this.strafeDir = Math.random() < 0.72 ? -this.strafeDir : this.strafeDir;
        const baseInterval = mode === 'kjump' ? 0.35 : 0.65;
        this.strafeTimer = baseInterval + Math.random() * (mode === 'kjump' ? 0.6 : 1.0);
      }

      const kJumpSpeedBoost = mode === 'kjump' ? 1.12 : 1.0;
      const speedMult = (this.grounded ? 1.0 : 0.88 + airStrafeFactor * 0.48) * kJumpSpeedBoost;
      const targetVx = this.strafeDir * strafeSpeed * speedMult;
      const accel = this.grounded ? 28 : 14 + airStrafeFactor * 15;
      this.vel.x += (targetVx - this.vel.x) * Math.min(1, accel * dt);

      if (mode === 'rush') {
        const minZ = -(this.config.minDistance || 10);
        const maxZ = -(this.config.maxDistance || 30);
        if (this.pos.z >= minZ) this.rushDir = -1;
        if (this.pos.z <= maxZ) this.rushDir = 1;
        this.vel.z = this.rushDir * (strafeSpeed * 0.42);
      } else {
        // Subtle depth weave in K-Jump / Strafe modes
        this.kJumpPhase += dt * (mode === 'kjump' ? 2.45 : 2.1);
        const desiredZ = this.baseZ + Math.sin(this.kJumpPhase) * (mode === 'kjump' ? 1.35 : 0.6);
        this.vel.z = (desiredZ - this.pos.z) * 2.5;
      }
    }

    // 2. K-Jump Vertical & Air-Tuck Simulation
    if (mode !== 'static' && jumpFrequency > 0 && kJumpIntensity > 0) {
      this.jumpCooldown -= dt;
      if (this.grounded && this.jumpCooldown <= 0) {
        // Trigger SF K-Jump: crisp upward impulse + optional rapid strafe flip
        const jumpPower = 5.7 + kJumpIntensity * 2.3 + Math.random() * 0.85;
        this.vel.y = jumpPower;
        this.grounded = false;
        if (Math.random() < 0.65 * kJumpIntensity) {
          this.strafeDir = -this.strafeDir;
        }
        const avgWait = 1.0 / Math.max(0.25, jumpFrequency);
        this.jumpCooldown = avgWait * (0.55 + Math.random() * 0.85);
      }
    }

    // Gravity
    if (!this.grounded) {
      this.vel.y -= (mode === 'kjump' ? 20.0 : 18.5) * dt;
    }

    // Integrate position
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;

    // Arena lane bounds
    if (this.pos.x > this.laneHalfWidth) {
      this.pos.x = this.laneHalfWidth;
      this.strafeDir = -1;
      this.vel.x = -Math.abs(this.vel.x);
    } else if (this.pos.x < -this.laneHalfWidth) {
      this.pos.x = -this.laneHalfWidth;
      this.strafeDir = 1;
      this.vel.x = Math.abs(this.vel.x);
    }

    // Ground landing
    if (this.pos.y <= 0) {
      this.pos.y = 0;
      this.vel.y = 0;
      this.grounded = true;
    }

    // K-Jump mid-air crouch tuck OR CS:GO grounded crouch peek
    let targetTuck = 0;
    if (!this.grounded && kJumpIntensity > 0.2) {
      targetTuck = 0.65 + kJumpIntensity * 0.35;
    } else if (this.grounded && this.csgoCrouching) {
      targetTuck = 1.0;
    }
    this.crouchTuck += (targetTuck - this.crouchTuck) * Math.min(1, 15 * dt);

    // Update Soldier rig animations
    this.root.position.copy(this.pos);

    // Face the shooter smoothly
    const dx = playerPos.x - this.pos.x;
    const dz = playerPos.z - this.pos.z;
    this.root.rotation.y = Math.atan2(dx, dz);

    // Limb & posture animation (SF-1 uses Image-2 bent-knee combat stance)
    const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    const isSf1 = this.botStyle === 'sf1';
    const groundCrouchDrop = this.grounded ? 0.34 * this.crouchTuck + (isSf1 ? 0.07 : 0) : 0;
    if (this.grounded) {
      this.animCycle += dt * (2.5 + horizSpeed * 2.1);
      const stride = Math.min(0.65, horizSpeed * 0.12) * Math.sin(this.animCycle);
      if (isSf1 && this.leftKneePivot && this.rightKneePivot) {
        this.leftLegPivot.rotation.x = -0.34 + stride * 0.75 - 0.3 * this.crouchTuck;
        this.rightLegPivot.rotation.x = -0.14 - stride * 0.75 - 0.3 * this.crouchTuck;
        this.leftKneePivot.rotation.x = 0.42 + 0.4 * this.crouchTuck;
        this.rightKneePivot.rotation.x = 0.36 + 0.4 * this.crouchTuck;
      } else {
        this.leftLegPivot.rotation.x = stride * (1 - 0.6 * this.crouchTuck) - 0.65 * this.crouchTuck;
        this.rightLegPivot.rotation.x = -stride * (1 - 0.6 * this.crouchTuck) + 0.45 * this.crouchTuck;
      }
      this.upperBody.position.y = (isSf1 ? 0.88 : 0.86) - Math.abs(stride) * 0.04 - groundCrouchDrop;
      this.upperBody.rotation.x = isSf1 ? 0.12 : 0;
      this.bodyRig.rotation.z = -this.vel.x * 0.022;
    } else {
      // Mid-air K-Jump tuck: knees raised, upper torso slightly compressed & leaning into strafe
      this.leftLegPivot.rotation.x = -0.85 * this.crouchTuck;
      this.rightLegPivot.rotation.x = -0.55 * this.crouchTuck;
      if (this.leftKneePivot && this.rightKneePivot) {
        this.leftKneePivot.rotation.x = 0.95 * this.crouchTuck;
        this.rightKneePivot.rotation.x = 0.75 * this.crouchTuck;
      }
      this.upperBody.position.y = (isSf1 ? 0.88 : 0.86) - 0.16 * this.crouchTuck;
      this.bodyRig.rotation.z = -this.vel.x * 0.032;
    }

    // Keep HP bar facing camera
    const airDrop = !this.grounded ? 0.16 * this.crouchTuck : 0;
    this.hpGroup.position.y = 2.02 - airDrop - groundCrouchDrop;
    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer -= dt;
    }
  }
}
