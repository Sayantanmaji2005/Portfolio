/**
 * Builds studio PMREM lighting and a Spider-Man themed 3D AI assistant rig (Spidey-Bot)
 * inside a Three.js scene for the floating NEXA AI Assistant trigger.
 */
export function createNexaSceneEnv(THREE, renderer, scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0f172a);

  const addPanel = (w, h, pos, rot, colorHex) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    envScene.add(mesh);
    return [geo, mat];
  };

  const envDisposables = [
    ...addPanel(14, 5, [0, 6, 0], [Math.PI / 2, 0, 0], 0xffffff),
    ...addPanel(4, 10, [-6, 0, 0], [0, Math.PI / 2, 0], 0xfee2e2),
    ...addPanel(4, 10, [6, 0, 0], [0, -Math.PI / 2, 0], 0xdbeafe),
    ...addPanel(12, 4, [0, 2, 6], [0, Math.PI, 0], 0xf8fafc),
  ];

  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  pmrem.dispose();
  envDisposables.forEach((d) => d.dispose());

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
  keyLight.position.set(4, 6, 8);
  const redRimLight = new THREE.DirectionalLight(0xdc2626, 0.85);
  redRimLight.position.set(-5, 2, 4);
  const blueRimLight = new THREE.DirectionalLight(0x1d4ed8, 0.85);
  blueRimLight.position.set(5, -2, 4);
  scene.add(ambientLight, keyLight, redRimLight, blueRimLight);

  return envRT;
}

export function createNexaRobotRig(THREE, scene, { includeAuraRing = true } = {}) {
  const redSuitMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    metalness: 0.14,
    roughness: 0.24,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
  });
  const blueSuitMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d4ed8,
    metalness: 0.18,
    roughness: 0.26,
    clearcoat: 0.85,
  });
  const inkBlackMat = new THREE.MeshPhysicalMaterial({
    color: 0x090b10,
    metalness: 0.22,
    roughness: 0.16,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
  });
  const whiteLensMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const hudAccentMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });

  const botRoot = new THREE.Group();
  const botGroup = new THREE.Group();
  botRoot.add(botGroup);
  scene.add(botRoot);

  const geos = [];
  const trackGeo = (g) => {
    geos.push(g);
    return g;
  };

  // Crimson Spider-Man dome helmet
  const headMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1, 36, 28)), redSuitMat);
  headMesh.scale.set(1.22, 0.96, 0.97);
  botGroup.add(headMesh);

  // Sculpted ink-black Spider-Web suit seams hugging the mask surface
  const webGroup = new THREE.Group();
  webGroup.scale.set(1.228, 0.968, 0.978);
  const meridianGeo = trackGeo(new THREE.TorusGeometry(1.004, 0.015, 8, 40));
  [-0.55, 0, 0.55].forEach((offsetAngle) => {
    const seam = new THREE.Mesh(meridianGeo, inkBlackMat);
    seam.rotation.y = Math.PI / 2 + offsetAngle;
    webGroup.add(seam);
  });
  [
    { y: 0.34, r: Math.cos(Math.asin(0.34)) },
    { y: -0.34, r: Math.cos(Math.asin(0.34)) },
  ].forEach(({ y, r }) => {
    const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(r * 1.004, 0.014, 8, 40)), inkBlackMat);
    ring.position.y = y;
    ring.rotation.x = Math.PI / 2;
    webGroup.add(ring);
  });
  botGroup.add(webGroup);

  // Cobalt-blue lower chin collar guard
  const chinCollar = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.68, 0.08, 12, 32, Math.PI * 0.9)),
    blueSuitMat
  );
  chinCollar.position.set(0, -0.78, 0.04);
  chinCollar.rotation.set(Math.PI * 0.48, 0, Math.PI * 0.05);
  botGroup.add(chinCollar);

  // Expressive angled Spider-Man white optical lenses (animate & blink together)
  const eyeGroupL = new THREE.Group();
  const eyeGroupR = new THREE.Group();
  const frameGeo = trackGeo(new THREE.SphereGeometry(0.31, 24, 20));
  const whiteGeo = trackGeo(new THREE.SphereGeometry(0.23, 22, 18));
  const glintGeo = trackGeo(new THREE.SphereGeometry(0.042, 12, 10));

  [
    { g: eyeGroupL, x: -0.39, rotY: -0.26, rotZ: 0.25 },
    { g: eyeGroupR, x: 0.39, rotY: 0.26, rotZ: -0.25 },
  ].forEach(({ g, x, rotY, rotZ }) => {
    const frame = new THREE.Mesh(frameGeo, inkBlackMat);
    frame.scale.set(1.06, 0.62, 0.24);

    const whiteLens = new THREE.Mesh(whiteGeo, whiteLensMat);
    whiteLens.scale.set(1.02, 0.56, 0.26);
    whiteLens.position.set(0, 0, 0.028);

    const hudDot = new THREE.Mesh(glintGeo, hudAccentMat);
    hudDot.scale.set(1.2, 0.65, 0.4);
    hudDot.position.set(rotZ > 0 ? 0.08 : -0.08, 0.03, 0.078);

    g.add(frame, whiteLens, hudDot);
    g.position.set(x, 0.05, 0.92);
    g.rotation.set(0, rotY, rotZ);
    botGroup.add(g);
  });

  // Top Spider-Tracer Antenna (Cobalt collar + black stem + glowing lens beacon)
  const antBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.19, 0.08, 20)), blueSuitMat);
  antBase.position.set(0, 0.95, 0);
  const antStem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.028, 0.034, 0.34, 12)), inkBlackMat);
  antStem.position.set(0, 1.13, 0);
  const antBall = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.115, 18, 16)), redSuitMat);
  antBall.position.set(0, 1.33, 0);
  const antCore = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.055, 12, 12)), whiteLensMat);
  antCore.position.set(0, 1.33, 0.08);
  botGroup.add(antBase, antStem, antBall, antCore);

  // Spider-Suit Torso (Cobalt blue base + Crimson chest armor + Mini Black Spider Emblem)
  const torso = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.58, 28, 22)), blueSuitMat);
  torso.scale.set(1.06, 0.72, 0.78);
  torso.position.set(0, -1.25, 0);
  botGroup.add(torso);

  const chestPlate = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.45, 22, 18)),
    redSuitMat
  );
  chestPlate.scale.set(1.12, 0.62, 0.56);
  chestPlate.position.set(0, -1.16, 0.2);
  botGroup.add(chestPlate);

  const spiderMark = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.095, 14, 12)), inkBlackMat);
  spiderMark.scale.set(0.85, 1.25, 0.45);
  spiderMark.position.set(0, -1.18, 0.43);
  botGroup.add(spiderMark);

  // Waving Crimson & Blue Suit Arm
  const waveArm = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.08, 0.34, 8, 12)), redSuitMat);
  waveArm.position.set(0.73, -1.06, 0.1);
  waveArm.rotation.z = -0.68;
  botGroup.add(waveArm);

  // Dual Spider-Man Cobalt Blue & Crimson Red Aura Ring
  let auraRing = null;
  if (includeAuraRing) {
    auraRing = new THREE.Group();
    auraRing.position.set(0, -0.22, -0.5);

    const blueArc = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.68, 0.048, 12, 48, Math.PI * 1.1)),
      blueSuitMat
    );
    const redArc = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.68, 0.048, 12, 48, Math.PI * 0.85)),
      redSuitMat
    );
    redArc.rotation.z = Math.PI * 1.12;

    const webNodeA = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.085, 14, 12)), inkBlackMat);
    webNodeA.position.set(1.68, 0, 0);
    const webNodeB = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.085, 14, 12)), inkBlackMat);
    webNodeB.position.set(-1.68, 0, 0);

    auraRing.add(blueArc, redArc, webNodeA, webNodeB);
    botRoot.add(auraRing);
  }

  const dispose = () => {
    redSuitMat.dispose();
    blueSuitMat.dispose();
    inkBlackMat.dispose();
    whiteLensMat.dispose();
    hudAccentMat.dispose();
    geos.forEach((g) => g.dispose());
  };

  return { botRoot, botGroup, eyeGroupL, eyeGroupR, waveArm, auraRing, dispose };
}
