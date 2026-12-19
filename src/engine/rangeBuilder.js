import * as THREE from '../../vendor/three/three.module.js';

export const MAP_SIZES = {
  compact: {
    label: 'Compact (CQB)',
    halfWidth: 10.5,
    backZ: -32,
    frontZ: 8,
    wallHeight: 8.5,
    laneHalfWidth: 7.2,
  },
  standard: {
    label: 'Standard Range',
    halfWidth: 16.5,
    backZ: -46,
    frontZ: 10,
    wallHeight: 9.5,
    laneHalfWidth: 10.5,
  },
  large: {
    label: 'Large Range',
    halfWidth: 23.0,
    backZ: -60,
    frontZ: 12,
    wallHeight: 11.0,
    laneHalfWidth: 15.0,
  },
  arena: {
    label: 'Wide Arena',
    halfWidth: 29.0,
    backZ: -74,
    frontZ: 14,
    wallHeight: 12.5,
    laneHalfWidth: 19.5,
  },
};

export const MAP_THEMES = {
  sf1_training: {
    label: 'SF-1 Training Camp',
    sky: '#b6ae99',
    fogNear: 58,
    fogFar: 145,
    hemiSky: '#fff7e6',
    hemiGround: '#8b7755',
    hemiIntensity: 1.28,
    sunColor: '#fff1d6',
    sunIntensity: 1.55,
    fillColor: '#e9dfc9',
    fillIntensity: 0.72,
    floorBg: '#b8a278',
    floorMinor: 'rgba(92, 74, 46, 0.08)',
    floorMajor: 'rgba(130, 106, 68, 0.14)',
    wallTop: '#b7a685',
    wallBottom: '#9b8b6c',
    wallTrim: '#75684f',
    wallGrid: 'rgba(60, 48, 30, 0.12)',
    beam: '#6e6554',
    strip: '#fff2d8',
    crate: '#684e36',
    crateTrim: '#4c3825',
    firingLine: '#8b7350',
    signBg: '#2e261b',
    signText: '#f5e7c8',
    isSf1Camp: true,
  },
  tactical_day: {
    label: 'Bright Daylight',
    sky: '#9dc4e8',
    fogNear: 55,
    fogFar: 135,
    hemiSky: '#ffffff',
    hemiGround: '#7a8ea3',
    hemiIntensity: 1.25,
    sunColor: '#fff8ec',
    sunIntensity: 1.6,
    fillColor: '#cfe6ff',
    fillIntensity: 0.75,
    floorBg: '#b8c5d3',
    floorMinor: 'rgba(30, 50, 75, 0.16)',
    floorMajor: 'rgba(255, 106, 51, 0.38)',
    wallTop: '#cbd5e1',
    wallBottom: '#94a3b8',
    wallTrim: '#ff6a33',
    wallGrid: 'rgba(15, 23, 42, 0.08)',
    beam: '#64748b',
    strip: '#ffffff',
    crate: '#64748b',
    crateTrim: '#ff6a33',
    firingLine: '#0284c7',
    signBg: '#1e293b',
    signText: '#f8fafc',
  },
  kovaaks_bright: {
    label: "KovaaK's Bright Grid",
    sky: '#dde6f0',
    fogNear: 65,
    fogFar: 150,
    hemiSky: '#ffffff',
    hemiGround: '#a8b6c7',
    hemiIntensity: 1.35,
    sunColor: '#ffffff',
    sunIntensity: 1.4,
    fillColor: '#e2f1ff',
    fillIntensity: 0.85,
    floorBg: '#d7e0ea',
    floorMinor: 'rgba(40, 60, 85, 0.2)',
    floorMajor: 'rgba(0, 150, 210, 0.42)',
    wallTop: '#c4d0de',
    wallBottom: '#9fb0c4',
    wallTrim: '#0ea5e9',
    wallGrid: 'rgba(15, 23, 42, 0.1)',
    beam: '#94a3b8',
    strip: '#f8fafc',
    crate: '#94a3b8',
    crateTrim: '#0ea5e9',
    firingLine: '#0284c7',
    signBg: '#0f172a',
    signText: '#38bdf8',
  },
  desert_dust: {
    label: 'CS:GO Dust Daylight',
    sky: '#d9c9a9',
    fogNear: 55,
    fogFar: 135,
    hemiSky: '#fff6e0',
    hemiGround: '#9b835c',
    hemiIntensity: 1.22,
    sunColor: '#fff1d0',
    sunIntensity: 1.65,
    fillColor: '#ffe7bf',
    fillIntensity: 0.65,
    floorBg: '#cdb790',
    floorMinor: 'rgba(85, 62, 32, 0.16)',
    floorMajor: 'rgba(190, 95, 35, 0.36)',
    wallTop: '#d6c29f',
    wallBottom: '#a68d65',
    wallTrim: '#c25e28',
    wallGrid: 'rgba(72, 52, 26, 0.1)',
    beam: '#8a7352',
    strip: '#fff7e6',
    crate: '#8b6f47',
    crateTrim: '#d97706',
    firingLine: '#d97706',
    signBg: '#2f2419',
    signText: '#fef3c7',
  },
  tactical_dark: {
    label: 'Tactical Night',
    sky: '#111a26',
    fogNear: 36,
    fogFar: 95,
    hemiSky: '#bfd9ff',
    hemiGround: '#24303e',
    hemiIntensity: 0.95,
    sunColor: '#fff4e6',
    sunIntensity: 1.4,
    fillColor: '#7bb3ff',
    fillIntensity: 0.52,
    floorBg: '#1e2936',
    floorMinor: 'rgba(130, 175, 220, 0.15)',
    floorMajor: 'rgba(255, 118, 52, 0.3)',
    wallTop: '#2a394a',
    wallBottom: '#1f2b38',
    wallTrim: '#ff6a33',
    wallGrid: 'rgba(255, 255, 255, 0.08)',
    beam: '#1b2532',
    strip: '#e6f2ff',
    crate: '#34465a',
    crateTrim: '#ff6a33',
    firingLine: '#00e5ff',
    signBg: '#101822',
    signText: '#e8f1fa',
  },
};

function createSf1SandTexture(repeatX, repeatZ) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#b9a379';
  ctx.fillRect(0, 0, 512, 512);

  // Sandy courtyard patches & pebbles matching Image 3
  for (let i = 0; i < 4200; i++) {
    const x = (i * 97) % 512;
    const y = (i * 193) % 512;
    const w = (i % 5) + 1;
    ctx.fillStyle =
      i % 3 === 0
        ? 'rgba(235, 220, 185, 0.14)'
        : i % 3 === 1
        ? 'rgba(110, 88, 54, 0.14)'
        : 'rgba(82, 65, 39, 0.09)';
    ctx.fillRect(x, y, w, w);
  }

  // Subtle dusty stone seam lines
  ctx.strokeStyle = 'rgba(92, 74, 48, 0.09)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatZ);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSf1BuildingTexture(repeatX) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Upper tan plaster
  ctx.fillStyle = '#b8a888';
  ctx.fillRect(0, 0, 512, 138);

  // Lower stone-block course (Image 3 right wall)
  ctx.fillStyle = '#a49576';
  ctx.fillRect(0, 138, 512, 118);

  // Weathering noise
  for (let i = 0; i < 1800; i++) {
    const x = (i * 73) % 512;
    const y = (i * 139) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(65, 52, 34, 0.08)' : 'rgba(245, 235, 210, 0.06)';
    ctx.fillRect(x, y, 3, 2);
  }

  // Block courses on lower wall
  ctx.strokeStyle = 'rgba(72, 58, 38, 0.28)';
  ctx.lineWidth = 2;
  for (let y = 138; y < 256; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    const offset = ((y - 138) / 24) % 2 === 0 ? 0 : 32;
    for (let x = offset; x < 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, Math.min(256, y + 24));
      ctx.stroke();
    }
  }

  // Dark upper story windows
  for (let x = 36; x < 480; x += 128) {
    ctx.fillStyle = '#6f6450';
    ctx.fillRect(x - 4, 24, 56, 72);
    ctx.fillStyle = '#2c2924';
    ctx.fillRect(x + 2, 30, 44, 60);
    ctx.fillStyle = '#47423a';
    ctx.fillRect(x + 22, 30, 4, 60);
    ctx.fillRect(x + 2, 58, 44, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(repeatX, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSf1Humvee(x, z) {
  const humvee = new THREE.Group();
  humvee.position.set(x, 0, z);
  humvee.rotation.y = 0.22;

  const oliveMat = new THREE.MeshStandardMaterial({ color: '#5b563c', roughness: 0.78, metalness: 0.22 });
  const rustTrimMat = new THREE.MeshStandardMaterial({ color: '#4c3e2b', roughness: 0.85, metalness: 0.2 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#2b3036', roughness: 0.25, metalness: 0.55 });
  const tireMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.9, metalness: 0.08 });
  const lampMat = new THREE.MeshBasicMaterial({ color: '#f3e3b4' });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.75, 4.4), oliveMat);
  chassis.position.y = 0.78;
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  chassis.userData.isEnvironment = true;

  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.78, 2.25), oliveMat);
  cab.position.set(0, 1.5, -0.35);
  cab.castShadow = true;
  cab.userData.isEnvironment = true;

  const hood = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.35, 1.4), rustTrimMat);
  hood.position.set(0, 1.18, 1.45);
  hood.rotation.x = 0.12;
  hood.userData.isEnvironment = true;

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.45, 0.08), glassMat);
  windshield.position.set(0, 1.52, 0.78);
  windshield.rotation.x = -0.22;

  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.26, 0.28), rustTrimMat);
  bumper.position.set(0, 0.62, 2.28);

  const roofRack = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 1.75), rustTrimMat);
  roofRack.position.set(0, 1.98, -0.45);

  for (const lx of [-0.72, 0.72]) {
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 10), lampMat);
    lamp.rotation.x = Math.PI / 2;
    lamp.position.set(lx, 0.92, 2.22);
    humvee.add(lamp);
  }

  const wheelGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.38, 14);
  for (const [wx, wz] of [
    [-1.12, 1.48],
    [1.12, 1.48],
    [-1.12, -1.48],
    [1.12, -1.48],
  ]) {
    const wheel = new THREE.Mesh(wheelGeo, tireMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, 0.45, wz);
    wheel.castShadow = true;
    humvee.add(wheel);
  }

  humvee.add(chassis, cab, hood, windshield, bumper, roofRack);
  return humvee;
}

function buildSf1CourtyardProps(rangeGroup, size, theme) {
  const halfW = size.halfWidth;
  const backZ = size.backZ;

  // 1. Left-center double metal garage door on back wall (Image 3)
  const frameMat = new THREE.MeshStandardMaterial({ color: '#786c58', roughness: 0.85, metalness: 0.1 });
  const doorMat = new THREE.MeshStandardMaterial({ color: '#8f846e', roughness: 0.7, metalness: 0.25 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#262420', roughness: 0.6, metalness: 0.4 });

  const garageFrame = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.1, 0.45), frameMat);
  garageFrame.position.set(-halfW * 0.32, 2.05, backZ + 0.52);
  garageFrame.userData.isEnvironment = true;
  const garageDoor = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.65, 0.52), doorMat);
  garageDoor.position.set(-halfW * 0.32, 1.85, backZ + 0.54);
  garageDoor.userData.isEnvironment = true;
  const garageSeam = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.6, 0.55), darkMetalMat);
  garageSeam.position.set(-halfW * 0.32, 1.85, backZ + 0.56);
  rangeGroup.add(garageFrame, garageDoor, garageSeam);

  // 2. Center concrete doorway frame & dark interior (Image 3)
  const doorwayOuter = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.4, 0.45), frameMat);
  doorwayOuter.position.set(0.3, 1.7, backZ + 0.52);
  doorwayOuter.userData.isEnvironment = true;
  const doorwayInner = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.95, 0.5), darkMetalMat);
  doorwayInner.position.set(0.3, 1.48, backZ + 0.55);
  doorwayInner.userData.isEnvironment = true;
  rangeGroup.add(doorwayOuter, doorwayInner);

  // 3. Wooden crate beside center door + stacked crates in left corner
  const crateMat = new THREE.MeshStandardMaterial({ color: '#6b4d34', roughness: 0.88, metalness: 0.05 });
  const crateTrimMat = new THREE.MeshStandardMaterial({ color: '#473220', roughness: 0.9, metalness: 0.05 });
  const addCrate = (x, y, z, w, h, d) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), crateMat);
    c.position.set(x, y, z);
    c.castShadow = true;
    c.receiveShadow = true;
    c.userData.isEnvironment = true;
    const t = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.12, d + 0.04), crateTrimMat);
    t.position.set(x, y + h * 0.35, z);
    rangeGroup.add(c, t);
  };

  addCrate(3.4, 1.0, backZ + 1.4, 1.9, 2.0, 1.6);
  addCrate(-halfW + 1.9, 1.5, backZ + 1.6, 2.6, 3.0, 2.2);
  addCrate(-halfW + 4.0, 1.1, backZ + 1.5, 1.8, 2.2, 1.8);

  // 4. Right elevated catwalk balcony + ladder + crouched spotter silhouette (Image 3)
  const balconyX = halfW * 0.56;
  const balconyW = halfW * 0.82;
  const balcony = new THREE.Mesh(new THREE.BoxGeometry(balconyW, 0.36, 2.8), frameMat);
  balcony.position.set(balconyX, 4.15, backZ + 1.5);
  balcony.castShadow = true;
  balcony.receiveShadow = true;
  balcony.userData.isEnvironment = true;
  rangeGroup.add(balcony);

  // Ladder on balcony edge
  const ladderX = balconyX - balconyW * 0.25;
  const ladderZ = backZ + 2.95;
  for (const rx of [-0.34, 0.34]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.4, 0.06), darkMetalMat);
    rail.position.set(ladderX + rx, 2.2, ladderZ);
    rangeGroup.add(rail);
  }
  for (let ry = 0.45; ry <= 4.1; ry += 0.45) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.05), darkMetalMat);
    rung.position.set(ladderX, ry, ladderZ);
    rangeGroup.add(rung);
  }

  // Spotter silhouette on top of balcony (Image 3 detail)
  const spotterBody = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.58, 0.3), darkMetalMat);
  spotterBody.position.set(ladderX + 0.55, 4.62, backZ + 1.6);
  const spotterHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), darkMetalMat);
  spotterHead.position.set(ladderX + 0.55, 5.04, backZ + 1.6);
  rangeGroup.add(spotterBody, spotterHead);

  // 5. Right-side building doorway (Image 3)
  const rightDoorOuter = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.2, 2.4), frameMat);
  rightDoorOuter.position.set(halfW - 0.46, 1.6, backZ + 12.0);
  const rightDoorInner = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.8, 1.8), darkMetalMat);
  rightDoorInner.position.set(halfW - 0.49, 1.4, backZ + 12.0);
  rangeGroup.add(rightDoorOuter, rightDoorInner);

  // 6. Parked Military Humvee on left side (Image 2 & Image 3)
  rangeGroup.add(buildSf1Humvee(-halfW + 2.4, backZ + 6.4));
}

function createGridTexture(theme, repeatX, repeatZ) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = theme.floorBg;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 1200; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)';
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.strokeStyle = theme.floorMinor;
  ctx.lineWidth = 1;
  for (let p = 0; p <= 512; p += 64) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
  }

  ctx.strokeStyle = theme.floorMajor;
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatZ);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWallTexture(theme, repeatX) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = theme.wallTop;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = theme.wallBottom;
  ctx.fillRect(0, 180, 512, 76);

  ctx.fillStyle = theme.wallTrim;
  ctx.fillRect(0, 174, 512, 6);

  ctx.strokeStyle = theme.wallGrid;
  ctx.lineWidth = 2;
  for (let x = 0; x < 512; x += 128) {
    ctx.strokeRect(x, 0, 128, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(repeatX, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDistanceSignTexture(label, theme) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = theme.signBg;
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = theme.wallTrim;
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, 248, 88);

  ctx.fillStyle = theme.signText;
  ctx.font = 'bold 44px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 50);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildTrainingRange(scene, initialSize = 'standard', initialTheme = 'sf1_training') {
  const rangeGroup = new THREE.Group();
  scene.add(rangeGroup);

  const effects = [];
  let currentSizeSpec = MAP_SIZES[initialSize] || MAP_SIZES.standard;

  function disposeGroupChildren(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.traverse) {
        child.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              if (m.map) m.map.dispose();
              m.dispose();
            }
          }
        });
      }
    }
  }

  function rebuild(sizeKey = 'standard', themeKey = 'sf1_training') {
    disposeGroupChildren(rangeGroup);

    const size = MAP_SIZES[sizeKey] || MAP_SIZES.standard;
    const theme = MAP_THEMES[themeKey] || MAP_THEMES.sf1_training;
    currentSizeSpec = size;

    const width = size.halfWidth * 2;
    const length = size.frontZ - size.backZ;
    const centerZ = (size.frontZ + size.backZ) * 0.5;

    scene.background = new THREE.Color(theme.sky);
    scene.fog = new THREE.Fog(theme.sky, theme.fogNear, theme.fogFar);

    const hemi = new THREE.HemisphereLight(theme.hemiSky, theme.hemiGround, theme.hemiIntensity);
    rangeGroup.add(hemi);

    const dirLight = new THREE.DirectionalLight(theme.sunColor, theme.sunIntensity);
    dirLight.position.set(14, 28, 16);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 2;
    dirLight.shadow.camera.far = 95;
    dirLight.shadow.camera.left = -size.halfWidth - 4;
    dirLight.shadow.camera.right = size.halfWidth + 4;
    dirLight.shadow.camera.top = 30;
    dirLight.shadow.camera.bottom = -30;
    rangeGroup.add(dirLight);

    const fillLight = new THREE.DirectionalLight(theme.fillColor, theme.fillIntensity);
    fillLight.position.set(-16, 14, -22);
    rangeGroup.add(fillLight);

    // Floor
    const floorGeo = new THREE.PlaneGeometry(width + 10, length + 10);
    const floorMat = new THREE.MeshStandardMaterial({
      map: theme.isSf1Camp
        ? createSf1SandTexture(Math.round(width / 3.5), Math.round(length / 3.5))
        : createGridTexture(theme, Math.round(width / 2.2), Math.round(length / 2.5)),
      roughness: theme.isSf1Camp ? 0.94 : 0.85,
      metalness: 0.04,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, centerZ);
    floor.receiveShadow = true;
    floor.userData.isEnvironment = true;
    rangeGroup.add(floor);

    // Side walls & back wall
    const wallHeight = theme.isSf1Camp ? Math.max(size.wallHeight, 10.5) : size.wallHeight;
    const sideWallMat = new THREE.MeshStandardMaterial({
      map: theme.isSf1Camp
        ? createSf1BuildingTexture(Math.max(3, Math.round(length / 13)))
        : createWallTexture(theme, Math.max(4, Math.round(length / 10))),
      roughness: 0.82,
      metalness: 0.08,
    });
    const backWallMat = new THREE.MeshStandardMaterial({
      map: theme.isSf1Camp
        ? createSf1BuildingTexture(Math.max(2, Math.round(width / 12)))
        : createWallTexture(theme, Math.max(3, Math.round(width / 8))),
      roughness: 0.82,
      metalness: 0.08,
    });

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.8, wallHeight, length), sideWallMat);
    leftWall.position.set(-size.halfWidth, wallHeight * 0.5, centerZ);
    leftWall.receiveShadow = true;
    leftWall.userData.isEnvironment = true;
    rangeGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.8, wallHeight, length), sideWallMat);
    rightWall.position.set(size.halfWidth, wallHeight * 0.5, centerZ);
    rightWall.receiveShadow = true;
    rightWall.userData.isEnvironment = true;
    rangeGroup.add(rightWall);

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(width + 1, wallHeight + 1, 1.0),
      backWallMat
    );
    backWall.position.set(0, (wallHeight + 1) * 0.5, size.backZ);
    backWall.receiveShadow = true;
    backWall.userData.isEnvironment = true;
    rangeGroup.add(backWall);

    // Image-1 Aim-Botz shooting box header beam (used in Tactical Day / Night; SF-1 Camp & KovaaK's stay open-sky like Image 3)
    if (!theme.isSf1Camp && themeKey !== 'kovaaks_bright') {
      const headerMat = new THREE.MeshStandardMaterial({
        color: '#9aa5b1',
        roughness: 0.55,
        metalness: 0.3,
      });
      const headerRim = new THREE.Mesh(new THREE.BoxGeometry(width, 0.24, 0.9), headerMat);
      headerRim.position.set(0, 3.45, -1.75);
      rangeGroup.add(headerRim);

      const stripeMat = new THREE.MeshBasicMaterial({ color: '#eab308' });
      const headerStripe = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, 0.04), stripeMat);
      headerStripe.position.set(0, 3.36, -1.29);
      rangeGroup.add(headerStripe);
    }

    if (theme.isSf1Camp) {
      buildSf1CourtyardProps(rangeGroup, size, theme);
    } else {
      // Shooting platform line
      const lineMat = new THREE.MeshBasicMaterial({ color: theme.firingLine });
      const firingLine = new THREE.Mesh(new THREE.PlaneGeometry(width - 4, 0.14), lineMat);
      firingLine.rotation.x = -Math.PI / 2;
      firingLine.position.set(0, 0.015, -2.2);
      rangeGroup.add(firingLine);

      // Overhead beams + bright strips
      const beamMat = new THREE.MeshStandardMaterial({
        color: theme.beam,
        roughness: 0.6,
        metalness: 0.35,
      });
      const stripMat = new THREE.MeshBasicMaterial({ color: theme.strip });
      for (let z = -6; z >= size.backZ + 4; z -= 10) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(width - 0.5, 0.4, 0.6), beamMat);
        beam.position.set(0, size.wallHeight - 0.25, z);
        rangeGroup.add(beam);

        const strip = new THREE.Mesh(new THREE.BoxGeometry(width * 0.62, 0.08, 0.28), stripMat);
        strip.position.set(0, size.wallHeight - 0.48, z);
        rangeGroup.add(strip);
      }

      // Distance markers (every 10m up to back wall)
      const distLineMat = new THREE.MeshBasicMaterial({
        color: theme.wallTrim,
        transparent: true,
        opacity: 0.52,
      });
      for (let dist = 10; dist <= Math.abs(size.backZ) - 4; dist += 10) {
        const strip = new THREE.Mesh(new THREE.PlaneGeometry(width - 2, 0.1), distLineMat);
        strip.rotation.x = -Math.PI / 2;
        strip.position.set(0, 0.012, -dist);
        rangeGroup.add(strip);

        const signMat = new THREE.MeshBasicMaterial({
          map: createDistanceSignTexture(`${dist}M`, theme),
        });
        for (const side of [-size.halfWidth + 0.55, size.halfWidth - 0.55]) {
          const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.8), signMat);
          sign.position.set(side, 2.4, -dist);
          sign.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
          rangeGroup.add(sign);
        }
      }

      // Tactical side crates scaled near outer edges so center target lanes stay clear
      const crateMat = new THREE.MeshStandardMaterial({
        color: theme.crate,
        roughness: 0.72,
        metalness: 0.18,
      });
      const crateTrimMat = new THREE.MeshStandardMaterial({
        color: theme.crateTrim,
        roughness: 0.5,
        metalness: 0.25,
      });

      const edgeX = size.halfWidth - 3.4;
      const crateSpecs = [
        [-edgeX, 0.75, -13, 2.2, 1.5, 1.4],
        [edgeX, 0.75, -16, 2.2, 1.5, 1.4],
        [-edgeX + 0.8, 1.0, Math.max(size.backZ + 6, -28), 2.5, 2.0, 1.6],
        [edgeX - 0.8, 1.0, Math.max(size.backZ + 6, -31), 2.5, 2.0, 1.6],
      ];
      for (const [x, y, z, w, h, d] of crateSpecs) {
        const crate = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), crateMat);
        crate.position.set(x, y, z);
        crate.castShadow = true;
        crate.receiveShadow = true;
        crate.userData.isEnvironment = true;
        rangeGroup.add(crate);

        const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.1, d + 0.04), crateTrimMat);
        trim.position.set(x, y + h * 0.32, z);
        rangeGroup.add(trim);
      }
    }

    return currentSizeSpec;
  }

  rebuild(initialSize, initialTheme);

  function spawnTracer(start, end, isHeadshot = false) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({
      color: isHeadshot ? '#ff4433' : '#ffd27a',
      transparent: true,
      opacity: 0.9,
    });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    effects.push({ obj: line, mat, geo, life: 0.08, maxLife: 0.08 });
  }

  function spawnImpact(pos, color = '#ffaa44') {
    const geo = new THREE.SphereGeometry(0.065, 6, 6);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.95,
    });
    const spark = new THREE.Mesh(geo, mat);
    spark.position.copy(pos);
    scene.add(spark);
    effects.push({ obj: spark, mat, geo, life: 0.18, maxLife: 0.18, scaleUp: true });
  }

  function updateEffects(dt) {
    for (let i = effects.length - 1; i >= 0; i--) {
      const fx = effects[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        scene.remove(fx.obj);
        fx.geo.dispose();
        fx.mat.dispose();
        effects.splice(i, 1);
      } else {
        const ratio = fx.life / fx.maxLife;
        fx.mat.opacity = ratio;
        if (fx.scaleUp) {
          const s = 1 + (1 - ratio) * 1.8;
          fx.obj.scale.setScalar(s);
        }
      }
    }
  }

  function clearEffects() {
    for (const fx of effects) {
      scene.remove(fx.obj);
      fx.geo.dispose();
      fx.mat.dispose();
    }
    effects.length = 0;
  }

  return {
    rebuild,
    getSizeSpec: () => currentSizeSpec,
    spawnTracer,
    spawnImpact,
    updateEffects,
    clearEffects,
  };
}
