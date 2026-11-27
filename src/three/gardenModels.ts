import * as THREE from 'three';
import type { ProceduralTextureSet } from './textures';

export interface GardenMaterials {
  oak: THREE.MeshStandardMaterial;
  oakDark: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  flintWall: THREE.MeshStandardMaterial;
  soil: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  terracottaGlazed: THREE.MeshPhysicalMaterial;
  wroughtIron: THREE.MeshStandardMaterial;
  copperAccent: THREE.MeshStandardMaterial;
  bark: THREE.MeshStandardMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  dispose: () => void;
}

export function createGardenMaterials(textures: ProceduralTextureSet): GardenMaterials {
  const oak = new THREE.MeshStandardMaterial({
    map: textures.woodMap,
    bumpMap: textures.woodBump,
    bumpScale: 0.03,
    roughness: 0.78,
    metalness: 0.02,
  });

  const oakDark = new THREE.MeshStandardMaterial({
    map: textures.woodMap,
    bumpMap: textures.woodBump,
    bumpScale: 0.03,
    color: new THREE.Color('#7a634b'),
    roughness: 0.84,
    metalness: 0.02,
  });

  const stone = new THREE.MeshStandardMaterial({
    map: textures.stoneMap,
    bumpMap: textures.stoneBump,
    bumpScale: 0.025,
    roughness: 0.88,
    metalness: 0.04,
  });

  const flintWall = new THREE.MeshStandardMaterial({
    map: textures.flintWallMap,
    bumpMap: textures.stoneBump,
    bumpScale: 0.04,
    roughness: 0.9,
    metalness: 0.05,
  });

  const soil = new THREE.MeshStandardMaterial({
    map: textures.soilMap,
    roughness: 0.96,
    metalness: 0.0,
  });

  const terracotta = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#b66a4c'),
    roughness: 0.72,
    metalness: 0.03,
  });

  // Coastal teal glazed ceramic planter echoing The Gardening Duo brand colour (#22a6a4)
  const terracottaGlazed = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#22a6a4'),
    roughness: 0.24,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.16,
  });

  const wroughtIron = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2c344c'),
    roughness: 0.38,
    metalness: 0.78,
  });

  const copperAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#b7774e'),
    roughness: 0.28,
    metalness: 0.86,
  });

  const bark = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#5a4637'),
    bumpMap: textures.woodBump,
    bumpScale: 0.05,
    roughness: 0.92,
    metalness: 0.0,
  });

  const contactShadow = new THREE.MeshBasicMaterial({
    map: textures.contactShadowMap,
    transparent: true,
    depthWrite: false,
    opacity: 0.45,
  });

  const all = [
    oak,
    oakDark,
    stone,
    flintWall,
    soil,
    terracotta,
    terracottaGlazed,
    wroughtIron,
    copperAccent,
    bark,
    contactShadow,
  ];

  return {
    oak,
    oakDark,
    stone,
    flintWall,
    soil,
    terracotta,
    terracottaGlazed,
    wroughtIron,
    copperAccent,
    bark,
    contactShadow,
    dispose: () => {
      all.forEach((m) => m.dispose());
    },
  };
}

function addContactShadow(parent: THREE.Group, width: number, depth: number, mat: THREE.MeshBasicMaterial) {
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), mat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.015;
  parent.add(shadowPlane);
}

/**
 * Composite 10-part Timber Pergola pivoted at bottom-center (y = 0)
 * Includes stone plinths, chamfered timber posts, cross-beams, rafters, and wrought-iron brackets
 */
export function buildTimberPergola(mats: GardenMaterials): THREE.Group {
  const group = new THREE.Group();
  const width = 4.2;
  const depth = 3.0;
  const height = 2.65;

  const postPositions: [number, number][] = [
    [-width / 2 + 0.25, -depth / 2 + 0.25],
    [width / 2 - 0.25, -depth / 2 + 0.25],
    [-width / 2 + 0.25, depth / 2 - 0.25],
    [width / 2 - 0.25, depth / 2 - 0.25],
  ];

  const plinthGeo = new THREE.BoxGeometry(0.28, 0.16, 0.28);
  const postGeo = new THREE.BoxGeometry(0.16, height - 0.16, 0.16);
  const bracketGeo = new THREE.BoxGeometry(0.19, 0.14, 0.19);
  const braceGeo = new THREE.BoxGeometry(0.1, 0.62, 0.1);

  postPositions.forEach(([px, pz]) => {
    const plinth = new THREE.Mesh(plinthGeo, mats.stone);
    plinth.position.set(px, 0.08, pz);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    group.add(plinth);

    const post = new THREE.Mesh(postGeo, mats.oak);
    post.position.set(px, 0.16 + (height - 0.16) / 2, pz);
    post.castShadow = true;
    post.receiveShadow = true;
    group.add(post);

    const bracket = new THREE.Mesh(bracketGeo, mats.wroughtIron);
    bracket.position.set(px, height - 0.08, pz);
    group.add(bracket);

    // Diagonal knee brace
    const brace = new THREE.Mesh(braceGeo, mats.oakDark);
    brace.position.set(px + (px < 0 ? 0.22 : -0.22), height - 0.34, pz);
    brace.rotation.z = px < 0 ? -Math.PI / 4 : Math.PI / 4;
    brace.castShadow = true;
    group.add(brace);
  });

  // Main longitudinal beams (bevelled profile)
  const beamShape = new THREE.Shape();
  beamShape.moveTo(-width / 2 - 0.35, -0.09);
  beamShape.lineTo(width / 2 + 0.35, -0.09);
  beamShape.lineTo(width / 2 + 0.25, 0.09);
  beamShape.lineTo(-width / 2 - 0.25, 0.09);
  beamShape.closePath();
  const beamGeo = new THREE.ExtrudeGeometry(beamShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  beamGeo.translate(0, 0, -0.07);

  [-depth / 2 + 0.25, depth / 2 - 0.25].forEach((bz) => {
    const beam = new THREE.Mesh(beamGeo, mats.oakDark);
    beam.position.set(0, height + 0.04, bz);
    beam.castShadow = true;
    beam.receiveShadow = true;
    group.add(beam);
  });

  // Top cross rafters
  const rafterGeo = new THREE.BoxGeometry(0.08, 0.12, depth + 0.55);
  const rafterCount = 7;
  for (let i = 0; i < rafterCount; i++) {
    const rx = -width / 2 + (i / (rafterCount - 1)) * width;
    const rafter = new THREE.Mesh(rafterGeo, mats.oak);
    rafter.position.set(rx, height + 0.18, 0);
    rafter.castShadow = true;
    group.add(rafter);
  }

  // Hanging brass/copper solar lantern accent inside pergola
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.45, 8), mats.wroughtIron);
  cord.position.set(0, height - 0.1, 0);
  group.add(cord);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.12, 16), mats.copperAccent);
  cap.position.set(0, height - 0.34, 0);
  group.add(cap);

  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 16, 12),
    new THREE.MeshStandardMaterial({
      color: '#fff6de',
      emissive: '#ffcf7d',
      emissiveIntensity: 0.55,
      roughness: 0.25,
    }),
  );
  globe.position.set(0, height - 0.42, 0);
  group.add(globe);

  addContactShadow(group, width + 0.6, depth + 0.6, mats.contactShadow);
  return group;
}

/**
 * Composite Slatted Garden Bench (8 parts) pivoted at bottom-center (y = 0)
 */
export function buildGardenBench(mats: GardenMaterials): THREE.Group {
  const group = new THREE.Group();
  const legGeo = new THREE.BoxGeometry(0.07, 0.44, 0.52);
  const armGeo = new THREE.BoxGeometry(0.07, 0.22, 0.52);
  const slatGeo = new THREE.BoxGeometry(1.65, 0.045, 0.1);

  [-0.72, 0.72].forEach((lx) => {
    const leg = new THREE.Mesh(legGeo, mats.wroughtIron);
    leg.position.set(lx, 0.22, 0);
    leg.castShadow = true;
    group.add(leg);

    const arm = new THREE.Mesh(armGeo, mats.wroughtIron);
    arm.position.set(lx, 0.53, -0.02);
    group.add(arm);

    const armTop = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.035, 0.54), mats.oak);
    armTop.position.set(lx, 0.65, -0.02);
    armTop.castShadow = true;
    group.add(armTop);
  });

  // 4 seat slats
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(slatGeo, mats.oak);
    slat.position.set(0, 0.445, -0.18 + i * 0.12);
    slat.castShadow = true;
    slat.receiveShadow = true;
    group.add(slat);
  }

  // 3 backrest slats (angled slightly)
  for (let i = 0; i < 3; i++) {
    const backSlat = new THREE.Mesh(slatGeo, mats.oakDark);
    backSlat.position.set(0, 0.62 + i * 0.13, -0.25 - i * 0.025);
    backSlat.rotation.x = -0.18;
    backSlat.castShadow = true;
    group.add(backSlat);
  }

  addContactShadow(group, 1.9, 0.9, mats.contactShadow);
  return group;
}

/**
 * Composite Raised Timber Sleeper Bed with Soil Mound & Corner Ties (7 parts)
 */
export function buildRaisedSleeperBed(
  width: number,
  depth: number,
  height: number,
  mats: GardenMaterials,
): THREE.Group {
  const group = new THREE.Group();
  const thickness = 0.14;

  // 4 timber walls
  const frontBackGeo = new THREE.BoxGeometry(width, height, thickness);
  const sideGeo = new THREE.BoxGeometry(thickness, height, depth - thickness * 2);

  const front = new THREE.Mesh(frontBackGeo, mats.oak);
  front.position.set(0, height / 2, depth / 2 - thickness / 2);
  front.castShadow = true;
  front.receiveShadow = true;
  group.add(front);

  const back = new THREE.Mesh(frontBackGeo, mats.oak);
  back.position.set(0, height / 2, -depth / 2 + thickness / 2);
  back.castShadow = true;
  back.receiveShadow = true;
  group.add(back);

  const left = new THREE.Mesh(sideGeo, mats.oakDark);
  left.position.set(-width / 2 + thickness / 2, height / 2, 0);
  left.castShadow = true;
  left.receiveShadow = true;
  group.add(left);

  const right = new THREE.Mesh(sideGeo, mats.oakDark);
  right.position.set(width / 2 - thickness / 2, height / 2, 0);
  right.castShadow = true;
  right.receiveShadow = true;
  group.add(right);

  // Wrought iron corner straps
  const strapGeo = new THREE.BoxGeometry(0.18, height * 0.85, 0.18);
  [
    [-width / 2 + 0.06, -depth / 2 + 0.06],
    [width / 2 - 0.06, -depth / 2 + 0.06],
    [-width / 2 + 0.06, depth / 2 - 0.06],
    [width / 2 - 0.06, depth / 2 - 0.06],
  ].forEach(([cx, cz]) => {
    const strap = new THREE.Mesh(strapGeo, mats.wroughtIron);
    strap.position.set(cx, height / 2, cz);
    group.add(strap);
  });

  // Rich compost soil bed inset
  const soilMesh = new THREE.Mesh(
    new THREE.BoxGeometry(width - thickness * 1.9, height * 0.86, depth - thickness * 1.9),
    mats.soil,
  );
  soilMesh.position.y = height * 0.44;
  soilMesh.receiveShadow = true;
  group.add(soilMesh);

  addContactShadow(group, width + 0.35, depth + 0.35, mats.contactShadow);
  return group;
}

/**
 * Lathed Glazed Ceramic or Terracotta Planter Urn with Soil & Accent Foliage (5 parts)
 */
export function buildCeramicPlanter(
  mats: GardenMaterials,
  glazed: boolean,
  scale = 1,
): THREE.Group {
  const group = new THREE.Group();
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.2, 0.0),
    new THREE.Vector2(0.24, 0.12),
    new THREE.Vector2(0.32, 0.34),
    new THREE.Vector2(0.3, 0.48),
    new THREE.Vector2(0.35, 0.54),
    new THREE.Vector2(0.31, 0.56),
    new THREE.Vector2(0.27, 0.5),
  ];
  const urnGeo = new THREE.LatheGeometry(points, 28);
  const urn = new THREE.Mesh(urnGeo, glazed ? mats.terracottaGlazed : mats.terracotta);
  urn.castShadow = true;
  urn.receiveShadow = true;
  group.add(urn);

  // Decorative collar ring
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.31, 0.022, 10, 28),
    glazed ? mats.copperAccent : mats.terracotta,
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.49;
  group.add(collar);

  // Soil cap
  const soilDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.06, 20), mats.soil);
  soilDisc.position.y = 0.49;
  group.add(soilDisc);

  // Multi-stem architectural foliage inside planter
  const leafMat = new THREE.MeshStandardMaterial({
    color: glazed ? '#3e7257' : '#587b4c',
    roughness: 0.62,
  });
  const bloomMat = new THREE.MeshStandardMaterial({
    color: glazed ? '#e6dce8' : '#d6896b',
    roughness: 0.55,
  });

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const sprig = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11 + (i % 2) * 0.03, 1), leafMat);
    sprig.scale.set(1.1, 1.35, 0.9);
    sprig.position.set(Math.cos(angle) * 0.12, 0.6 + (i % 3) * 0.06, Math.sin(angle) * 0.12);
    sprig.castShadow = true;
    group.add(sprig);
  }

  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 + 0.5;
    const bloom = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 1), bloomMat);
    bloom.position.set(Math.cos(angle) * 0.08, 0.78 + i * 0.04, Math.sin(angle) * 0.08);
    group.add(bloom);
  }

  group.scale.setScalar(scale);
  addContactShadow(group, 0.85, 0.85, mats.contactShadow);
  return group;
}

/**
 * Multi-Stem Ornamental Garden Tree (Amelanchier / Silver Birch style, 10+ parts)
 * Uses curved TubeGeometry trunks & layered irregular canopy clusters — never a single primitive!
 */
export function buildMultiStemTree(mats: GardenMaterials, seed = 1): THREE.Group {
  const group = new THREE.Group();

  const trunkCurves = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08 * seed, 0.9, 0.06),
      new THREE.Vector3(0.24 * seed, 1.85, 0.14),
      new THREE.Vector3(0.35 * seed, 2.55, 0.12),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 0, -0.02),
      new THREE.Vector3(-0.18 * seed, 0.85, -0.1),
      new THREE.Vector3(-0.34 * seed, 1.75, -0.2),
      new THREE.Vector3(-0.42 * seed, 2.4, -0.16),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0, 0.04),
      new THREE.Vector3(0.02, 0.95, -0.14),
      new THREE.Vector3(0.08, 1.9, -0.26),
      new THREE.Vector3(0.12, 2.65, -0.22),
    ]),
  ];

  trunkCurves.forEach((curve, idx) => {
    const tubeGeo = new THREE.TubeGeometry(curve, 16, idx === 0 ? 0.075 : 0.06, 8, false);
    const trunk = new THREE.Mesh(tubeGeo, mats.bark);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);
  });

  // Root collar mound
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.18, 10), mats.bark);
  collar.position.y = 0.09;
  group.add(collar);

  // Layered foliage cloud clusters with varied greens
  const foliageShades = ['#466c49', '#578055', '#3d5e43', '#6b9162'];
  const canopyOffsets: [number, number, number, number][] = [
    [0.34 * seed, 2.65, 0.14, 0.68],
    [-0.42 * seed, 2.45, -0.18, 0.62],
    [0.08, 2.82, -0.22, 0.72],
    [0.0, 2.48, 0.26, 0.56],
    [-0.18 * seed, 2.95, 0.04, 0.58],
    [0.48 * seed, 2.38, -0.12, 0.48],
  ];

  canopyOffsets.forEach(([x, y, z, r], i) => {
    const mat = new THREE.MeshStandardMaterial({
      color: foliageShades[i % foliageShades.length],
      roughness: 0.76 + (i % 2) * 0.1,
    });
    const cluster = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat);
    cluster.scale.set(1.18, 0.78, 1.08);
    cluster.position.set(x, y, z);
    cluster.rotation.set(i * 0.6, i * 1.1, 0);
    cluster.castShadow = true;
    cluster.receiveShadow = true;
    group.add(cluster);
  });

  addContactShadow(group, 2.5, 2.5, mats.contactShadow);
  return group;
}

/**
 * Bevelled Sandstone Stepping Flagstones seated flush on turf
 */
export function buildSteppingStonePath(mats: GardenMaterials): THREE.Group {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, -0.24);
  shape.lineTo(0.32, -0.26);
  shape.lineTo(0.38, 0.22);
  shape.lineTo(-0.3, 0.26);
  shape.closePath();

  const stoneGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.018,
    bevelSegments: 2,
  });
  stoneGeo.rotateX(Math.PI / 2);

  const coords: [number, number, number][] = [
    [-2.4, 2.6, 0.12],
    [-1.45, 2.25, -0.08],
    [-0.55, 1.85, 0.06],
    [0.35, 1.4, -0.05],
    [1.2, 0.9, 0.09],
    [2.05, 0.35, -0.06],
  ];

  coords.forEach(([x, z, rot]) => {
    const slab = new THREE.Mesh(stoneGeo, mats.stone);
    slab.position.set(x, 0.055, z);
    slab.rotation.y = rot;
    slab.receiveShadow = true;
    slab.castShadow = true;
    group.add(slab);
  });

  return group;
}
