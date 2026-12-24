/**
 * Builds studio PMREM lighting and the 3D NEXA AI robot rig inside a Three.js scene.
 * Shared by the floating NEXA AI Assistant button and the Education showcase.
 */
export function createNexaSceneEnv(THREE, renderer, scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x1f2937);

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
    ...addPanel(4, 10, [-6, 0, 0], [0, Math.PI / 2, 0], 0xe0f2fe),
    ...addPanel(4, 10, [6, 0, 0], [0, -Math.PI / 2, 0], 0xccfbf1),
    ...addPanel(12, 4, [0, 2, 6], [0, Math.PI, 0], 0xf8fafc),
  ];

  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  pmrem.dispose();
  envDisposables.forEach((d) => d.dispose());

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
  keyLight.position.set(4, 6, 8);
  const rimLight = new THREE.DirectionalLight(0x2dd4bf, 0.9);
  rimLight.position.set(-5, -2, 4);
  scene.add(ambientLight, keyLight, rimLight);

  return envRT;
}

export function createNexaRobotRig(THREE, scene, { includeAuraRing = true } = {}) {
  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.08,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const tealMat = new THREE.MeshPhysicalMaterial({
    color: 0x2dd4bf,
    metalness: 0.2,
    roughness: 0.25,
    clearcoat: 0.8,
  });
  const visorMat = new THREE.MeshPhysicalMaterial({
    color: 0x070b12,
    metalness: 0.25,
    roughness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
  });
  const cyanGlowMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x050910 });
  const smileMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });

  const botRoot = new THREE.Group();
  const botGroup = new THREE.Group();
  botRoot.add(botGroup);
  scene.add(botRoot);

  const geos = [];
  const trackGeo = (g) => {
    geos.push(g);
    return g;
  };

  // White rounded ceramic dome head
  const headMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1, 36, 28)), shellMat);
  headMesh.scale.set(1.22, 0.95, 0.96);
  botGroup.add(headMesh);

  // Glossy black pill visor
  const visorMesh = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(1, 32, 24, Math.PI / 2 - 0.95, 1.9, Math.PI / 2 - 0.36, 0.72)),
    visorMat
  );
  visorMesh.scale.set(1.235, 0.965, 0.98);
  visorMesh.position.y = 0.04;
  botGroup.add(visorMesh);

  // Glowing cyan ring eyes + dark pupils
  const eyeGroupL = new THREE.Group();
  const eyeGroupR = new THREE.Group();
  const ringGeo = trackGeo(new THREE.TorusGeometry(0.14, 0.032, 12, 28));
  const pupilGeo = trackGeo(new THREE.SphereGeometry(0.085, 16, 14));
  const glintGeo = trackGeo(new THREE.SphereGeometry(0.028, 10, 10));

  [
    { g: eyeGroupL, x: -0.32 },
    { g: eyeGroupR, x: 0.32 },
  ].forEach(({ g, x }) => {
    const ring = new THREE.Mesh(ringGeo, cyanGlowMat);
    const pupil = new THREE.Mesh(pupilGeo, pupilMat);
    pupil.scale.set(1, 1, 0.45);
    const glint = new THREE.Mesh(glintGeo, shellMat);
    glint.position.set(0.035, 0.035, 0.045);
    g.add(ring, pupil, glint);
    g.position.set(x, 0.06, 0.96);
    botGroup.add(g);
  });

  // Smile arc
  const smile = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.16, 0.024, 10, 24, Math.PI * 0.75)),
    smileMat
  );
  smile.position.set(0, -0.38, 0.91);
  smile.rotation.z = Math.PI * 1.125;
  botGroup.add(smile);

  // Top antenna (teal cap + stem + white sphere)
  const antBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.18, 0.08, 20)), tealMat);
  antBase.position.set(0, 0.95, 0);
  const antStem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.026, 0.032, 0.36, 12)), shellMat);
  antStem.position.set(0, 1.14, 0);
  const antBall = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.11, 18, 16)), shellMat);
  antBall.position.set(0, 1.35, 0);
  botGroup.add(antBase, antStem, antBall);

  // Rounded torso + waving arm
  const torso = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.58, 28, 22)), shellMat);
  torso.scale.set(1.05, 0.72, 0.78);
  torso.position.set(0, -1.25, 0);
  botGroup.add(torso);

  const waveArm = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.075, 0.32, 8, 12)), shellMat);
  waveArm.position.set(0.72, -1.06, 0.1);
  waveArm.rotation.z = -0.68;
  botGroup.add(waveArm);

  // Teal chat-bubble aura ring
  let auraRing = null;
  if (includeAuraRing) {
    auraRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.68, 0.045, 12, 48)), tealMat);
    auraRing.position.set(0, -0.22, -0.5);
    botRoot.add(auraRing);
  }

  const dispose = () => {
    shellMat.dispose();
    tealMat.dispose();
    visorMat.dispose();
    cyanGlowMat.dispose();
    pupilMat.dispose();
    smileMat.dispose();
    geos.forEach((g) => g.dispose());
  };

  return { botRoot, botGroup, eyeGroupL, eyeGroupR, waveArm, auraRing, dispose };
}
