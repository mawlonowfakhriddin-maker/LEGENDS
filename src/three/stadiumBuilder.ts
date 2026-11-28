import * as THREE from 'three';
import { StadiumTourConfig } from '../data/footballData';

export interface BuiltStadium {
  group: THREE.Group;
  hotspotMeshes: THREE.Mesh[];
  ballMesh: THREE.Mesh;
  ribbonTexture: THREE.CanvasTexture;
  floodlightCones: THREE.Mesh[];
  dispose: () => void;
}

export function createPitchTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  // Striped emerald turf
  const stripes = 18;
  const stripeW = canvas.width / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1f6e34' : '#257d3c';
    ctx.fillRect(i * stripeW, 0, stripeW + 1, canvas.height);
  }

  // Subtle organic turf grain
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  for (let i = 0; i < 1800; i++) {
    const x = (i * 73) % canvas.width;
    const y = (i * 137) % canvas.height;
    ctx.fillRect(x, y, 2, 2);
  }

  const padX = 48;
  const padY = 40;
  const pitchW = canvas.width - padX * 2;
  const pitchH = canvas.height - padY * 2;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  ctx.strokeStyle = 'rgba(250, 250, 248, 0.92)';
  ctx.lineWidth = 4;

  // Outer touchlines
  ctx.strokeRect(padX, padY, pitchW, pitchH);

  // Halfway line
  ctx.beginPath();
  ctx.moveTo(cx, padY);
  ctx.lineTo(cx, padY + pitchH);
  ctx.stroke();

  // Center circle & spot
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#fafaf8';
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fill();

  // Left penalty & 6-yard box
  const penW = 142;
  const penH = 340;
  ctx.strokeRect(padX, cy - penH / 2, penW, penH);
  ctx.strokeRect(padX, cy - 155 / 2, 50, 155);

  // Right penalty & 6-yard box
  ctx.strokeRect(padX + pitchW - penW, cy - penH / 2, penW, penH);
  ctx.strokeRect(padX + pitchW - 50, cy - 155 / 2, 50, 155);

  // Penalty spots
  ctx.beginPath();
  ctx.arc(padX + 96, cy, 4.5, 0, Math.PI * 2);
  ctx.arc(padX + pitchW - 96, cy, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Penalty arcs
  ctx.beginPath();
  ctx.arc(padX + 96, cy, 78, -0.68, 0.68);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(padX + pitchW - 96, cy, 78, Math.PI - 0.68, Math.PI + 0.68);
  ctx.stroke();

  // Corner arcs
  const cR = 14;
  ctx.beginPath();
  ctx.arc(padX, padY, cR, 0, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(padX + pitchW, padY, cR, Math.PI / 2, Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(padX + pitchW, padY + pitchH, cR, Math.PI, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(padX, padY + pitchH, cR, Math.PI * 1.5, Math.PI * 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createLedRibbonTexture(
  text: string,
  primaryHex: string,
  secondaryHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, '#0a1020');
  grad.addColorStop(0.5, secondaryHex);
  grad.addColorStop(1, '#0a1020');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = primaryHex === '#FFFFFF' ? '#f8fafc' : '#ffffff';
  ctx.font = '700 46px "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  const repeated = `${text}   ${text}   ${text}`;
  ctx.fillText(repeated, 24, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createSoccerBallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f5f5f4';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#1c1917';
  const cols = 8;
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 2 === 0) {
        const cx = (c + 0.5) * (canvas.width / cols);
        const cy = (r + 0.5) * (canvas.height / rows);
        ctx.beginPath();
        for (let k = 0; k < 5; k++) {
          const a = (k * Math.PI * 2) / 5 - Math.PI / 2;
          const px = cx + Math.cos(a) * 16;
          const py = cy + Math.sin(a) * 16;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGoalGroup(matFrame: THREE.Material, matNet: THREE.Material): THREE.Group {
  const goal = new THREE.Group();
  const width = 6.2;
  const height = 2.1;
  const depth = 1.6;

  const postGeo = new THREE.CylinderGeometry(0.08, 0.08, height, 10);
  const leftPost = new THREE.Mesh(postGeo, matFrame);
  leftPost.position.set(-width / 2, height / 2, 0);
  const rightPost = new THREE.Mesh(postGeo, matFrame);
  rightPost.position.set(width / 2, height / 2, 0);

  const crossbarGeo = new THREE.CylinderGeometry(0.08, 0.08, width + 0.16, 10);
  const crossbar = new THREE.Mesh(crossbarGeo, matFrame);
  crossbar.rotation.z = Math.PI / 2;
  crossbar.position.set(0, height, 0);

  const backNetGeo = new THREE.BoxGeometry(width, height, depth);
  const backNet = new THREE.Mesh(backNetGeo, matNet);
  backNet.position.set(0, height / 2, -depth / 2);

  goal.add(leftPost, rightPost, crossbar, backNet);
  return goal;
}

export function buildStadiumGroup(
  config: StadiumTourConfig,
  renderer: THREE.WebGLRenderer,
  isNight: boolean,
): BuiltStadium {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const hotspotMeshes: THREE.Mesh[] = [];
  const floodlightCones: THREE.Mesh[] = [];

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const pitchTex = createPitchTexture(maxAniso);
  const ribbonTex = createLedRibbonTexture(
    config.ribbonText,
    config.primaryColor,
    config.secondaryColor,
    maxAniso,
  );
  const ballTex = createSoccerBallTexture();
  disposables.push(pitchTex, ribbonTex, ballTex);

  // 1. Extended Plaza & Horizon Ground (no floating void!)
  const outerGroundGeo = new THREE.CircleGeometry(280, 72);
  const outerGroundMat = new THREE.MeshStandardMaterial({
    color: isNight ? 0x111827 : 0xd6d0c4,
    roughness: 0.92,
    metalness: 0.04,
  });
  const outerGround = new THREE.Mesh(outerGroundGeo, outerGroundMat);
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.y = -0.15;
  outerGround.receiveShadow = true;
  group.add(outerGround);
  disposables.push(outerGroundGeo, outerGroundMat);

  // Urban Stadium Plaza Apron
  const plazaGeo = new THREE.RingGeometry(48, 76, 64);
  const plazaMat = new THREE.MeshStandardMaterial({
    color: isNight ? 0x1e293b : 0xcbc3b5,
    roughness: 0.85,
    metalness: 0.08,
  });
  const plaza = new THREE.Mesh(plazaGeo, plazaMat);
  plaza.rotation.x = -Math.PI / 2;
  plaza.scale.set(1.18, 0.95, 1);
  plaza.position.y = -0.05;
  plaza.receiveShadow = true;
  group.add(plaza);
  disposables.push(plazaGeo, plazaMat);

  // 2. Pitch Apron (Stade de France gets terracotta athletics track perimeter)
  const apronGeo = new THREE.PlaneGeometry(66, 46);
  const apronMat = new THREE.MeshStandardMaterial({
    color: config.id === 'stadefrance' ? 0x8c3b2b : 0x164e27,
    roughness: 0.88,
    metalness: 0.02,
  });
  const apron = new THREE.Mesh(apronGeo, apronMat);
  apron.rotation.x = -Math.PI / 2;
  apron.position.y = 0.01;
  apron.receiveShadow = true;
  group.add(apron);
  disposables.push(apronGeo, apronMat);

  // 3. Detailed Striped Football Pitch (X: 54m scaled, Z: 36m scaled)
  const pitchGeo = new THREE.PlaneGeometry(54, 36);
  const pitchMat = new THREE.MeshStandardMaterial({
    map: pitchTex,
    roughness: 0.86,
    metalness: 0.0,
  });
  const pitch = new THREE.Mesh(pitchGeo, pitchMat);
  pitch.rotation.x = -Math.PI / 2;
  pitch.position.y = 0.04;
  pitch.receiveShadow = true;
  group.add(pitch);
  disposables.push(pitchGeo, pitchMat);

  // 4. Composite 3D Goals at both ends
  const goalFrameMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.25,
    metalness: 0.6,
  });
  const goalNetMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    wireframe: true,
    transparent: true,
    opacity: 0.45,
  });
  disposables.push(goalFrameMat, goalNetMat);

  const leftGoal = createGoalGroup(goalFrameMat, goalNetMat);
  leftGoal.rotation.y = Math.PI / 2;
  leftGoal.position.set(-24.4, 0.04, 0);
  group.add(leftGoal);

  const rightGoal = createGoalGroup(goalFrameMat, goalNetMat);
  rightGoal.rotation.y = -Math.PI / 2;
  rightGoal.position.set(24.4, 0.04, 0);
  group.add(rightGoal);

  // 5. Animated Center Match Ball (3D Sphere + subtle halo shadow)
  const ballGeo = new THREE.SphereGeometry(0.42, 24, 24);
  const ballMat = new THREE.MeshStandardMaterial({
    map: ballTex,
    roughness: 0.35,
    metalness: 0.1,
  });
  const ballMesh = new THREE.Mesh(ballGeo, ballMat);
  ballMesh.position.set(0, 0.8, 0);
  ballMesh.castShadow = true;
  group.add(ballMesh);
  disposables.push(ballGeo, ballMat);

  // 6. Multi-Tier Grandstand Seating Bowl (Elliptical Lathe/Ring Architecture)
  const tierColors =
    config.id === 'bernabeu'
      ? [0x1e3a8a, 0x2563eb, 0xf1f5f9]
      : config.id === 'campnou'
      ? [0x004d98, 0xa50044, 0x004d98]
      : [0x002395, 0xf8fafc, 0xed2939];

  // Lower, Middle, Upper Seating Tiers around oval
  const tierSpecs = [
    { innerR: 32, outerR: 38.5, height: 4.5, y: 2.2, color: tierColors[0] },
    { innerR: 38.8, outerR: 45.2, height: 5.5, y: 7.4, color: tierColors[1] },
    { innerR: 45.6, outerR: 51.5, height: 6.2, y: 13.4, color: tierColors[2] },
  ];

  tierSpecs.forEach((tier, idx) => {
    // Open-ended conical frustum slice creating stepped seating slope
    const pts = [
      new THREE.Vector2(tier.innerR, tier.y - tier.height / 2),
      new THREE.Vector2(tier.outerR, tier.y + tier.height / 2),
      new THREE.Vector2(tier.outerR + 0.8, tier.y + tier.height / 2),
      new THREE.Vector2(tier.outerR + 0.8, tier.y - tier.height / 2 - 0.5),
    ];
    const bowlGeo = new THREE.LatheGeometry(pts, 64);
    const bowlMat = new THREE.MeshStandardMaterial({
      color: tier.color,
      roughness: 0.72 - idx * 0.08,
      metalness: 0.12,
    });
    const bowlMesh = new THREE.Mesh(bowlGeo, bowlMat);
    bowlMesh.scale.set(1.22, 1, 0.88);
    bowlMesh.castShadow = true;
    bowlMesh.receiveShadow = true;
    group.add(bowlMesh);
    disposables.push(bowlGeo, bowlMat);
  });

  // 7. Glowing Perimeter LED Fascia Ribbon between Tiers 1 & 2
  const ribbonGeo = new THREE.CylinderGeometry(38.6, 38.6, 1.35, 64, 1, true);
  const ribbonMat = new THREE.MeshStandardMaterial({
    map: ribbonTex,
    emissive: new THREE.Color(config.secondaryColor),
    emissiveMap: ribbonTex,
    emissiveIntensity: isNight ? 1.5 : 0.6,
    roughness: 0.3,
    side: THREE.DoubleSide,
  });
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbonMesh.scale.set(1.22, 1, 0.88);
  ribbonMesh.position.y = 4.9;
  group.add(ribbonMesh);
  disposables.push(ribbonGeo, ribbonMat);

  // 8. Signature Exterior Shell & Roof Architecture per Stadium
  if (config.id === 'bernabeu') {
    // Iconic Santiago Bernabéu futuristic curved brushed-steel louvered shell
    const shellPts = [
      new THREE.Vector2(52.5, 0),
      new THREE.Vector2(55.5, 9),
      new THREE.Vector2(54.2, 19),
      new THREE.Vector2(50.5, 22.5),
    ];
    const shellGeo = new THREE.LatheGeometry(shellPts, 72);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbe2ea,
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.55,
      anisotropy: 0.7,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    shell.scale.set(1.22, 1, 0.88);
    shell.castShadow = true;
    group.add(shell);
    disposables.push(shellGeo, shellMat);

    // Metallic horizontal architectural louver rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.18,
    });
    disposables.push(ringMat);
    for (let h = 3; h <= 20; h += 3.4) {
      const r = h < 12 ? 54.8 : 53.2;
      const louverGeo = new THREE.TorusGeometry(r, 0.22, 8, 72);
      const louver = new THREE.Mesh(louverGeo, ringMat);
      louver.rotation.x = Math.PI / 2;
      louver.scale.set(1.22, 0.88, 1);
      louver.position.y = h;
      group.add(louver);
      disposables.push(louverGeo);
    }

    // Retractable Roof Canopy + 360° Suspended Halo Scoreboard
    const roofGeo = new THREE.RingGeometry(24, 52.5, 72);
    const roofMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.65,
      roughness: 0.28,
      side: THREE.DoubleSide,
    });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.rotation.x = -Math.PI / 2;
    roof.scale.set(1.22, 0.88, 1);
    roof.position.y = 22.6;
    roof.castShadow = true;
    group.add(roof);

    const haloGeo = new THREE.CylinderGeometry(23.5, 23.5, 1.8, 64, 1, true);
    const haloMat = new THREE.MeshStandardMaterial({
      map: ribbonTex,
      emissive: new THREE.Color(0x1e40af),
      emissiveIntensity: isNight ? 1.8 : 0.7,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.scale.set(1.22, 1, 0.88);
    halo.position.y = 21.3;
    group.add(halo);
    disposables.push(roofGeo, roofMat, haloGeo, haloMat);
  } else if (config.id === 'campnou') {
    // Spotify Camp Nou open architectural colonnade & tension-cable solar roof ring
    const colGeo = new THREE.CylinderGeometry(0.45, 0.55, 17.5, 10);
    const colMat = new THREE.MeshStandardMaterial({
      color: 0xe7e5e4,
      roughness: 0.6,
      metalness: 0.15,
    });
    const colCount = 36;
    const colInst = new THREE.InstancedMesh(colGeo, colMat, colCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < colCount; i++) {
      const a = (i / colCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 53 * 1.22, 8.75, Math.sin(a) * 53 * 0.88);
      dummy.rotation.set(0, -a, 0);
      dummy.updateMatrix();
      colInst.setMatrixAt(i, dummy.matrix);
    }
    colInst.computeBoundingSphere();
    group.add(colInst);

    const solarRoofGeo = new THREE.RingGeometry(27, 53, 64);
    const solarRoofMat = new THREE.MeshStandardMaterial({
      color: 0x0f294a,
      metalness: 0.75,
      roughness: 0.25,
      side: THREE.DoubleSide,
    });
    const solarRoof = new THREE.Mesh(solarRoofGeo, solarRoofMat);
    solarRoof.rotation.x = -Math.PI / 2;
    solarRoof.scale.set(1.22, 0.88, 1);
    solarRoof.position.y = 21.5;
    group.add(solarRoof);
    disposables.push(colGeo, colMat, solarRoofGeo, solarRoofMat);
  } else {
    // Stade de France: Signature suspended elliptical halo roof + 18 steel masts
    const mastGeo = new THREE.CylinderGeometry(0.35, 0.55, 29, 10);
    const mastMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.82,
      roughness: 0.25,
    });
    const mastCount = 18;
    const mastInst = new THREE.InstancedMesh(mastGeo, mastMat, mastCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < mastCount; i++) {
      const a = (i / mastCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 52.5 * 1.22, 14.5, Math.sin(a) * 52.5 * 0.88);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      mastInst.setMatrixAt(i, dummy.matrix);
    }
    mastInst.computeBoundingSphere();
    group.add(mastInst);

    const haloRoofGeo = new THREE.RingGeometry(28, 53, 64);
    const haloRoofMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.45,
      roughness: 0.35,
      side: THREE.DoubleSide,
    });
    const haloRoof = new THREE.Mesh(haloRoofGeo, haloRoofMat);
    haloRoof.rotation.x = -Math.PI / 2;
    haloRoof.scale.set(1.22, 0.88, 1);
    haloRoof.position.y = 24.5;
    group.add(haloRoof);
    disposables.push(mastGeo, mastMat, haloRoofGeo, haloRoofMat);
  }

  // 9. Floodlight Towers / Roof Light Beams (illuminated dramatically in Night mode)
  const coneGeo = new THREE.ConeGeometry(14, 24, 24, 1, true);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: isNight ? 0.08 : 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(coneGeo, coneMat);

  const lightPositions: [number, number, number][] = [
    [34, 22, 22],
    [-34, 22, 22],
    [34, 22, -22],
    [-34, 22, -22],
  ];

  lightPositions.forEach(([lx, ly, lz]) => {
    const fixtureGeo = new THREE.BoxGeometry(4.2, 1.2, 1.2);
    const fixtureMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0xe0f2fe),
      emissiveIntensity: isNight ? 2.5 : 0.3,
    });
    const fixture = new THREE.Mesh(fixtureGeo, fixtureMat);
    fixture.position.set(lx, ly, lz);
    fixture.lookAt(0, 0, 0);
    group.add(fixture);
    disposables.push(fixtureGeo, fixtureMat);

    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(lx * 0.55, ly * 0.55, lz * 0.55);
    cone.lookAt(0, 0, 0);
    cone.rotateX(-Math.PI / 2);
    group.add(cone);
    floodlightCones.push(cone);
  });

  // 10. Interactive 3D Hotspot Beacons (Layer 1 for high-speed raycasting)
  const beaconGeo = new THREE.OctahedronGeometry(1.15, 0);
  const ringBeaconGeo = new THREE.RingGeometry(1.4, 1.8, 24);
  disposables.push(beaconGeo, ringBeaconGeo);

  config.hotspots.forEach((hs) => {
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: new THREE.Color(0xd97706),
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.6,
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(...hs.position);
    beacon.userData.hotspotId = hs.id;
    beacon.layers.enable(1);
    group.add(beacon);
    hotspotMeshes.push(beacon);
    disposables.push(beaconMat);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfef3c7,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringBeaconGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(hs.position[0], hs.position[1] - 1.3, hs.position[2]);
    group.add(ring);
    disposables.push(ringMat);
  });

  return {
    group,
    hotspotMeshes,
    ballMesh,
    ribbonTexture: ribbonTex,
    floodlightCones,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
