import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { createGardenTextures } from '../three/textures';
import {
  buildCeramicPlanter,
  buildGardenBench,
  buildMultiStemTree,
  buildRaisedSleeperBed,
  buildSteppingStonePath,
  buildTimberPergola,
  createGardenMaterials,
} from '../three/gardenModels';

type ConceptMode = 'border' | 'meadow' | 'reuse';
type LightMood = 'morning' | 'midday' | 'golden';
type CameraPresetKey = 'overview' | 'terrace' | 'border' | 'meadow';

interface CameraPreset {
  label: string;
  pos: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<CameraPresetKey, CameraPreset> = {
  overview: { label: 'Overview', pos: [9.4, 6.2, 10.2], target: [0, 0.9, 0] },
  terrace: { label: 'Seating Terrace', pos: [3.8, 2.5, 4.9], target: [-1.4, 1.15, -1.6] },
  border: { label: 'Planting Border', pos: [6.4, 2.7, 3.8], target: [2.2, 0.85, -1.1] },
  meadow: { label: 'Meadow Path', pos: [-5.6, 2.4, 6.8], target: [0.3, 0.55, 1.2] },
};

const LIGHT_MOODS: Record<
  LightMood,
  {
    label: string;
    skyHex: number;
    sunHex: number;
    sunIntensity: number;
    sunPos: [number, number, number];
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    fogDensity: number;
  }
> = {
  morning: {
    label: 'Morning',
    skyHex: 0xdfecea,
    sunHex: 0xfff1dc,
    sunIntensity: 2.1,
    sunPos: [12, 11, 8],
    hemiSky: 0xcbe5ef,
    hemiGround: 0x5c6855,
    hemiIntensity: 0.95,
    fogDensity: 0.022,
  },
  midday: {
    label: 'Midday',
    skyHex: 0xd9eaee,
    sunHex: 0xfffaf0,
    sunIntensity: 2.45,
    sunPos: [7, 16, 9],
    hemiSky: 0xd6eef7,
    hemiGround: 0x53664b,
    hemiIntensity: 1.05,
    fogDensity: 0.017,
  },
  golden: {
    label: 'Golden Hour',
    skyHex: 0xe6dcd2,
    sunHex: 0xffc98a,
    sunIntensity: 2.25,
    sunPos: [-13, 6.5, 9],
    hemiSky: 0xf0d6be,
    hemiGround: 0x4b473a,
    hemiIntensity: 0.85,
    fogDensity: 0.024,
  },
};

const CONCEPT_INFO: Record<ConceptMode, { label: string; summary: string }> = {
  border: {
    label: 'Bespoke Border',
    summary: 'Layered perennial planting, oak pergola seating and glazed coastal ceramic pots.',
  },
  meadow: {
    label: 'Wildflower Lawn',
    summary: 'Alternative lawn approach blending native wildflowers, varied grasses and stepping stones.',
  },
  reuse: {
    label: 'Reuse & Repurpose',
    summary: 'Reclaimed timber sleeper beds and repurposed terracotta vessels arranged for practical growing.',
  },
};

// Scratch math objects allocated once outside the render loop
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const GardenConcept3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [conceptMode, setConceptMode] = useState<ConceptMode>('border');
  const [lightMood, setLightMood] = useState<LightMood>('morning');
  const [activeCamera, setActiveCamera] = useState<CameraPresetKey>('overview');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  // Refs bridging React state into the single WebGL lifecycle without tearing down the canvas
  const stateRef = useRef({
    conceptMode: 'border' as ConceptMode,
    lightMood: 'morning' as LightMood,
    desiredPos: new THREE.Vector3(...CAMERA_PRESETS.overview.pos),
    desiredTarget: new THREE.Vector3(...CAMERA_PRESETS.overview.target),
    isTransitioning: false,
    applyVisualState: null as null | (() => void),
  });

  useEffect(() => {
    stateRef.current.conceptMode = conceptMode;
    stateRef.current.lightMood = lightMood;
    stateRef.current.applyVisualState?.();
  }, [conceptMode, lightMood]);

  const selectCameraPreset = (presetKey: CameraPresetKey) => {
    setActiveCamera(presetKey);
    const p = CAMERA_PRESETS[presetKey];
    stateRef.current.desiredPos.set(...p.pos);
    stateRef.current.desiredTarget.set(...p.target);
    stateRef.current.isTransitioning = true;
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
    };
    const handleContextRestored = () => {
      renderer.render(scene, camera);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const initialMood = LIGHT_MOODS[stateRef.current.lightMood];
    scene.background = new THREE.Color(initialMood.skyHex);
    scene.fog = new THREE.FogExp2(initialMood.skyHex, initialMood.fogDensity);

    // Mandatory RoomEnvironment + PMREMGenerator on every device for realistic PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const width = mount.clientWidth || 900;
    const height = mount.clientHeight || 520;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.minPolarAngle = 0.28;
    controls.minDistance = 4.2;
    controls.maxDistance = 20;
    controls.enablePan = false;
    controls.update();

    controls.addEventListener('start', () => {
      stateRef.current.isTransitioning = false;
    });

    // Studio outdoor lighting rig (<= 3 lights, warm key + cool Hemisphere fill + subtle rim)
    const hemiLight = new THREE.HemisphereLight(
      initialMood.hemiSky,
      initialMood.hemiGround,
      initialMood.hemiIntensity,
    );
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(initialMood.sunHex, initialMood.sunIntensity);
    sunLight.position.set(...initialMood.sunPos);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 42;
    const d = 10.5;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xc8e7eb, 0.48);
    rimLight.position.set(-10, 8, -10);
    scene.add(rimLight);

    // Procedural textures & PBR materials
    const textures = createGardenTextures(renderer.capabilities.getMaxAnisotropy());
    const mats = createGardenMaterials(textures);

    // Extended natural ground plane (blends smoothly into horizon fog — never a boxed void)
    const groundMat = new THREE.MeshStandardMaterial({
      map: textures.lawnMap,
      roughnessMap: textures.lawnRoughness,
      roughness: 0.92,
      metalness: 0.0,
    });
    const outerGround = new THREE.Mesh(new THREE.CircleGeometry(68, 48), groundMat);
    outerGround.rotation.x = -Math.PI / 2;
    outerGround.receiveShadow = true;
    scene.add(outerGround);

    // Raised sandstone patio terrace (offset cleanly at y = 0.06 so no Z-fighting)
    const patioGeo = new THREE.BoxGeometry(5.2, 0.12, 4.0);
    const patio = new THREE.Mesh(patioGeo, mats.stone);
    patio.position.set(-1.5, 0.06, -1.7);
    patio.receiveShadow = true;
    scene.add(patio);

    // Sussex flint low garden boundary wall along back & left perimeter
    const wallBack = new THREE.Mesh(new THREE.BoxGeometry(14.6, 1.05, 0.36), mats.flintWall);
    wallBack.position.set(0.2, 0.525, -4.6);
    wallBack.castShadow = true;
    wallBack.receiveShadow = true;
    scene.add(wallBack);

    const wallCapBack = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.09, 0.44), mats.stone);
    wallCapBack.position.set(0.2, 1.095, -4.6);
    wallCapBack.castShadow = true;
    scene.add(wallCapBack);

    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.05, 10.6), mats.flintWall);
    wallLeft.position.set(-6.9, 0.525, 0.52);
    wallLeft.castShadow = true;
    wallLeft.receiveShadow = true;
    scene.add(wallLeft);

    const wallCapLeft = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.09, 10.8), mats.stone);
    wallCapLeft.position.set(-6.9, 1.095, 0.52);
    wallCapLeft.castShadow = true;
    scene.add(wallCapLeft);

    // Natural perimeter evergreen hedging behind the flint wall (InstancedMesh)
    const hedgeCount = 28;
    const hedgeGeo = new THREE.IcosahedronGeometry(0.85, 1);
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    const hedgeInst = new THREE.InstancedMesh(hedgeGeo, hedgeMat, hedgeCount);
    hedgeInst.castShadow = !isSoftwareGl;
    hedgeInst.receiveShadow = true;
    for (let i = 0; i < hedgeCount; i++) {
      const alongBack = i < 16;
      const idx = alongBack ? i : i - 16;
      const hx = alongBack ? -7.2 + idx * 1.02 : -7.65;
      const hz = alongBack ? -5.45 : -4.4 + idx * 0.96;
      const s = 0.88 + ((i * 37) % 10) * 0.03;
      _dummy.position.set(hx, 0.92 * s, hz);
      _dummy.scale.set(1.05 * s, 1.25 * s, 0.95 * s);
      _dummy.rotation.set(i * 0.4, i * 0.9, 0);
      _dummy.updateMatrix();
      hedgeInst.setMatrixAt(i, _dummy.matrix);
      _color.setHSL(0.32 + (i % 4) * 0.014, 0.28, 0.23 + (i % 3) * 0.035);
      hedgeInst.setColorAt(i, _color);
    }
    hedgeInst.instanceMatrix.needsUpdate = true;
    if (hedgeInst.instanceColor) hedgeInst.instanceColor.needsUpdate = true;
    hedgeInst.computeBoundingSphere();
    scene.add(hedgeInst);

    // Core garden structures seated flush on patio/ground
    const pergola = buildTimberPergola(mats);
    pergola.position.set(-1.5, 0.12, -1.7);
    scene.add(pergola);

    const bench = buildGardenBench(mats);
    bench.position.set(-1.5, 0.12, -2.25);
    scene.add(bench);

    const steppingPath = buildSteppingStonePath(mats);
    scene.add(steppingPath);

    // Ornamental multi-stem trees framing the garden naturally
    const treeRight = buildMultiStemTree(mats, 1);
    treeRight.position.set(4.5, 0, -2.8);
    scene.add(treeRight);

    const treeLeft = buildMultiStemTree(mats, -1);
    treeLeft.position.set(-5.1, 0, -3.1);
    treeLeft.scale.setScalar(0.86);
    scene.add(treeLeft);

    // Mode-specific feature groups (toggled cleanly so visitors explore Matt & Simon's approaches)
    const borderGroup = new THREE.Group();
    const raisedBorderBed = buildRaisedSleeperBed(3.6, 1.9, 0.42, mats);
    raisedBorderBed.position.set(2.5, 0, -1.35);
    borderGroup.add(raisedBorderBed);

    const glazedPotA = buildCeramicPlanter(mats, true, 1.05);
    glazedPotA.position.set(0.45, 0.12, -0.35);
    borderGroup.add(glazedPotA);

    const glazedPotB = buildCeramicPlanter(mats, true, 0.82);
    glazedPotB.position.set(-3.35, 0.12, -0.35);
    borderGroup.add(glazedPotB);

    // Layered border shrubs & perennials inside border bed (InstancedMesh)
    const borderPlantCount = 42;
    const shrubGeo = new THREE.DodecahedronGeometry(0.24, 1);
    const shrubMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 });
    const borderPlants = new THREE.InstancedMesh(shrubGeo, shrubMat, borderPlantCount);
    borderPlants.castShadow = !isSoftwareGl;
    borderPlants.receiveShadow = true;
    const borderPalette = [0x4f7c54, 0x678f60, 0x7c70a8, 0x9987bd, 0x22a6a4, 0xc9a36f];
    for (let i = 0; i < borderPlantCount; i++) {
      const col = i % 7;
      const row = Math.floor(i / 7);
      const px = 1.05 + col * 0.48 + ((i * 19) % 7) * 0.025;
      const pz = -2.02 + row * 0.27 + ((i * 13) % 5) * 0.02;
      const scaleY = 0.75 + (row === 0 ? 0.65 : row === 1 ? 0.4 : 0.2) + ((i * 7) % 4) * 0.1;
      _dummy.position.set(px, 0.42 + 0.14 * scaleY, pz);
      _dummy.scale.set(0.9 + (i % 3) * 0.12, scaleY, 0.9 + ((i + 1) % 3) * 0.12);
      _dummy.rotation.set(i * 0.5, i * 1.1, 0);
      _dummy.updateMatrix();
      borderPlants.setMatrixAt(i, _dummy.matrix);
      _color.setHex(borderPalette[i % borderPalette.length]);
      borderPlants.setColorAt(i, _color);
    }
    borderPlants.instanceMatrix.needsUpdate = true;
    if (borderPlants.instanceColor) borderPlants.instanceColor.needsUpdate = true;
    borderPlants.computeBoundingSphere();
    borderGroup.add(borderPlants);
    scene.add(borderGroup);

    // Mode 2: Wildflower Meadow & Ornamental Grasses (InstancedMesh with gentle sway)
    const meadowGroup = new THREE.Group();
    const grassCount = 240;
    const bladeGeo = new THREE.ConeGeometry(0.045, 0.56, 5);
    bladeGeo.translate(0, 0.28, 0);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
    const grassInst = new THREE.InstancedMesh(bladeGeo, bladeMat, grassCount);
    const flowerCount = 85;
    const flowerGeo = new THREE.OctahedronGeometry(0.065, 1);
    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.52 });
    const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);

    const grassBase: { x: number; z: number; s: number; phase: number }[] = [];
    const flowerPalette = [0xf2e8c6, 0x9c82c9, 0xe8a87c, 0x7cb5c7, 0xe3cf6b];

    for (let i = 0; i < grassCount; i++) {
      const a = (i * 2.39996) % (Math.PI * 2);
      const r = 1.1 + ((i * 73) % 100) * 0.036;
      const gx = 0.8 + Math.cos(a) * r * 1.15;
      const gz = 1.15 + Math.sin(a) * r * 0.85;
      const s = 0.75 + ((i * 29) % 10) * 0.06;
      grassBase.push({ x: gx, z: gz, s, phase: i * 0.37 });
      _dummy.position.set(gx, 0, gz);
      _dummy.scale.set(s, s * 1.1, s);
      _dummy.rotation.set(0.08, a, 0.06);
      _dummy.updateMatrix();
      grassInst.setMatrixAt(i, _dummy.matrix);
      _color.setHSL(0.24 + (i % 5) * 0.02, 0.36, 0.34 + (i % 4) * 0.04);
      grassInst.setColorAt(i, _color);
    }
    grassInst.instanceMatrix.needsUpdate = true;
    if (grassInst.instanceColor) grassInst.instanceColor.needsUpdate = true;
    grassInst.frustumCulled = false;

    for (let i = 0; i < flowerCount; i++) {
      const b = grassBase[i * 2];
      _dummy.position.set(b.x, 0.48 * b.s, b.z);
      _dummy.scale.setScalar(0.85 + (i % 3) * 0.22);
      _dummy.rotation.set(i * 0.4, i * 0.7, 0);
      _dummy.updateMatrix();
      flowerInst.setMatrixAt(i, _dummy.matrix);
      _color.setHex(flowerPalette[i % flowerPalette.length]);
      flowerInst.setColorAt(i, _color);
    }
    flowerInst.instanceMatrix.needsUpdate = true;
    if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
    flowerInst.frustumCulled = false;

    meadowGroup.add(grassInst, flowerInst);
    scene.add(meadowGroup);

    // Mode 3: Reuse & Repurpose Corner (Reclaimed Sleeper Planters + Repurposed Vessels)
    const reuseGroup = new THREE.Group();
    const bedA = buildRaisedSleeperBed(2.3, 1.25, 0.46, mats);
    bedA.position.set(2.1, 0, -1.65);
    reuseGroup.add(bedA);

    const bedB = buildRaisedSleeperBed(2.3, 1.25, 0.38, mats);
    bedB.position.set(2.65, 0, 0.35);
    bedB.rotation.y = 0.14;
    reuseGroup.add(bedB);

    const terracottaPot1 = buildCeramicPlanter(mats, false, 1.15);
    terracottaPot1.position.set(0.35, 0.12, -0.35);
    reuseGroup.add(terracottaPot1);

    const terracottaPot2 = buildCeramicPlanter(mats, true, 0.9);
    terracottaPot2.position.set(0.95, 0, -0.1);
    reuseGroup.add(terracottaPot2);

    const terracottaPot3 = buildCeramicPlanter(mats, false, 0.78);
    terracottaPot3.position.set(-3.2, 0.12, -0.4);
    reuseGroup.add(terracottaPot3);

    // Kitchen herbs & relocated shrubs inside reclaimed beds
    const herbCount = 26;
    const herbInst = new THREE.InstancedMesh(shrubGeo, shrubMat, herbCount);
    herbInst.castShadow = !isSoftwareGl;
    const herbPalette = [0x4c7c57, 0x76996b, 0x3b6e66, 0x8ea37e];
    for (let i = 0; i < herbCount; i++) {
      const inFirst = i < 13;
      const idx = inFirst ? i : i - 13;
      const hx = (inFirst ? 1.3 : 1.85) + (idx % 5) * 0.38;
      const hz = (inFirst ? -1.95 : 0.05) + Math.floor(idx / 5) * 0.32;
      _dummy.position.set(hx, inFirst ? 0.56 : 0.48, hz);
      _dummy.scale.set(0.72, 0.68 + (i % 3) * 0.16, 0.72);
      _dummy.rotation.set(0, i * 0.8, 0);
      _dummy.updateMatrix();
      herbInst.setMatrixAt(i, _dummy.matrix);
      _color.setHex(herbPalette[i % herbPalette.length]);
      herbInst.setColorAt(i, _color);
    }
    herbInst.instanceMatrix.needsUpdate = true;
    if (herbInst.instanceColor) herbInst.instanceColor.needsUpdate = true;
    herbInst.computeBoundingSphere();
    reuseGroup.add(herbInst);
    scene.add(reuseGroup);

    // Apply initial mode & lighting
    const applyVisualState = () => {
      const mode = stateRef.current.conceptMode;
      borderGroup.visible = mode === 'border';
      meadowGroup.visible = mode === 'meadow' || mode === 'border';
      meadowGroup.scale.setScalar(mode === 'meadow' ? 1.0 : 0.65);
      meadowGroup.position.set(mode === 'meadow' ? 0 : -1.2, 0, mode === 'meadow' ? 0 : 1.0);
      reuseGroup.visible = mode === 'reuse';

      const mood = LIGHT_MOODS[stateRef.current.lightMood];
      scene.background = new THREE.Color(mood.skyHex);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(mood.skyHex);
        scene.fog.density = mood.fogDensity;
      }
      sunLight.color.setHex(mood.sunHex);
      sunLight.intensity = mood.sunIntensity;
      sunLight.position.set(...mood.sunPos);
      hemiLight.color.setHex(mood.hemiSky);
      hemiLight.groundColor.setHex(mood.hemiGround);
      hemiLight.intensity = mood.hemiIntensity;
    };

    stateRef.current.applyVisualState = applyVisualState;
    applyVisualState();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ResizeObserver keeps canvas matched to container (including full-screen toggle)
    const resizeObserver = new ResizeObserver(() => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(mount);
    renderer.setSize(width, height, false);

    // Animation loop with software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth damped camera preset transitions
      if (stateRef.current.isTransitioning) {
        _targetPos.copy(stateRef.current.desiredPos);
        _targetLook.copy(stateRef.current.desiredTarget);
        const lambda = 4.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, lambda, dt);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, lambda, dt);

        if (
          camera.position.distanceToSquared(_targetPos) < 0.002 &&
          controls.target.distanceToSquared(_targetLook) < 0.002
        ) {
          stateRef.current.isTransitioning = false;
        }
      }

      // Gentle breeze sway on meadow grasses & trees (only when not reduced-motion & visible)
      if (!reducedMotion && !isSoftwareGl) {
        treeRight.rotation.z = Math.sin(elapsed * 0.9) * 0.014;
        treeLeft.rotation.z = Math.sin(elapsed * 0.8 + 1.4) * 0.012;
        if (meadowGroup.visible) {
          for (let i = 0; i < grassCount; i++) {
            const b = grassBase[i];
            const sway = Math.sin(elapsed * 1.5 + b.phase) * 0.11;
            _dummy.position.set(b.x, 0, b.z);
            _dummy.scale.set(b.s, b.s * 1.1, b.s);
            _dummy.rotation.set(0.06 + sway * 0.6, b.phase, sway);
            _dummy.updateMatrix();
            grassInst.setMatrixAt(i, _dummy.matrix);
          }
          grassInst.instanceMatrix.needsUpdate = true;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

      mats.dispose();
      textures.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFallback) {
    return (
      <div className="rounded-xl border border-[#cadcd7] bg-[#edf5f3] p-8 text-center">
        <p className="font-display text-xl text-[#2c344c]">Interactive 3D Garden Visualiser</p>
        <p className="mt-2 text-sm text-[#414e5f]">
          WebGL is not available in this browser. Explore our real project photographs below or get in touch to discuss your garden layout.
        </p>
      </div>
    );
  }

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 h-screen w-screen bg-[#dfecea]'
          : 'relative h-[540px] w-full overflow-hidden rounded-xl border border-[#cadcd7] bg-[#dfecea] sm:h-[600px]'
      }
    >
      {/* Isolated WebGL mount container */}
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D garden design concept visualiser — drag to orbit, scroll to zoom"
      />

      {/* Minimal top-left title overlay (solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4">
        <div className="pointer-events-auto max-w-md rounded-lg border border-[#cadcd7] bg-[#f7faf9]/95 px-4 py-3 shadow-sm">
          <p className="text-xs font-medium tracking-wide text-[#147472]">
            Interactive 3D Spatial Concept
          </p>
          <p className="mt-0.5 font-display text-base font-medium text-[#2c344c]">
            {CONCEPT_INFO[conceptMode].label}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-[#414e5f]">
            {CONCEPT_INFO[conceptMode].summary}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsFullscreen((prev) => !prev)}
          className="pointer-events-auto inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#cadcd7] bg-[#f7faf9]/95 px-3.5 py-2 text-xs font-medium text-[#2c344c] shadow-sm transition-colors hover:bg-[#e4f0ed] whitespace-nowrap shrink-0"
          aria-label={isFullscreen ? 'Exit full-screen 3D view' : 'Expand 3D garden view to full screen'}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exit Full Screen</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full Screen</span>
            </>
          )}
        </button>
      </div>

      {/* Unified Collapsible Bottom Control Dock (solid rgba surface, zero side-panel clutter) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center px-3">
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-[#cadcd7] bg-[#182032]/95 px-3.5 py-1.5 text-xs font-medium text-[#e4f0ed] transition-colors hover:bg-[#2c344c] whitespace-nowrap"
          aria-expanded={!dockCollapsed}
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto flex w-full max-w-[920px] flex-wrap items-center justify-between gap-3 rounded-xl border border-[#3c4a64] bg-[#182032]/95 px-4 py-3 text-[#f7faf9] shadow-lg">
            {/* Garden Approach Selector */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Garden concept style">
              {(Object.keys(CONCEPT_INFO) as ConceptMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setConceptMode(mode)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    conceptMode === mode
                      ? 'bg-[#22a6a4] text-white'
                      : 'bg-[#2c344c] text-[#d5e5e1] hover:bg-[#405f83] hover:text-white'
                  }`}
                >
                  {CONCEPT_INFO[mode].label}
                </button>
              ))}
            </div>

            <div className="hidden h-5 w-px bg-[#405f83]/60 md:block" aria-hidden="true" />

            {/* Camera Viewpoints */}
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Camera viewpoints">
              {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectCameraPreset(key)}
                  className={`min-h-[36px] rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeCamera === key
                      ? 'bg-[#e4f0ed] text-[#182032]'
                      : 'text-[#d5e5e1] hover:bg-[#2c344c] hover:text-white'
                  }`}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              ))}
            </div>

            <div className="hidden h-5 w-px bg-[#405f83]/60 lg:block" aria-hidden="true" />

            {/* Light Presets & Reset */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Daylight setting">
              {(Object.keys(LIGHT_MOODS) as LightMood[]).map((mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => setLightMood(mood)}
                  className={`min-h-[36px] rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    lightMood === mood
                      ? 'bg-[#405f83] text-white'
                      : 'text-[#c4d5d2] hover:bg-[#2c344c] hover:text-white'
                  }`}
                >
                  {LIGHT_MOODS[mood].label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => selectCameraPreset('overview')}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-[#c4d5d2] transition-colors hover:bg-[#2c344c] hover:text-white"
                title="Reset camera view"
                aria-label="Reset camera view"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
