import * as THREE from 'three';

function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export interface ProceduralTextureSet {
  lawnMap: THREE.CanvasTexture;
  lawnRoughness: THREE.CanvasTexture;
  woodMap: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  stoneMap: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  soilMap: THREE.CanvasTexture;
  flintWallMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

export function createGardenTextures(maxAnisotropy: number): ProceduralTextureSet {
  const created: THREE.CanvasTexture[] = [];

  const configure = (
    canvas: HTMLCanvasElement,
    isColor: boolean,
    repeatX = 1,
    repeatY = 1,
  ) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.anisotropy = Math.min(maxAnisotropy, 8);
    tex.needsUpdate = true;
    created.push(tex);
    return tex;
  };

  // 1. Lawn Turf Albedo & Roughness
  const lawnCanvas = document.createElement('canvas');
  lawnCanvas.width = 512;
  lawnCanvas.height = 512;
  const lctx = lawnCanvas.getContext('2d')!;
  const lrand = createSeededRandom(101);
  lctx.fillStyle = '#4e6f46';
  lctx.fillRect(0, 0, 512, 512);
  // Subtle lawn mowing bands
  for (let stripe = 0; stripe < 4; stripe++) {
    lctx.fillStyle = stripe % 2 === 0 ? 'rgba(130, 168, 108, 0.14)' : 'rgba(38, 60, 34, 0.12)';
    lctx.fillRect(stripe * 128, 0, 128, 512);
  }
  for (let i = 0; i < 6000; i++) {
    const x = lrand() * 512;
    const y = lrand() * 512;
    const shade = lrand();
    lctx.fillStyle =
      shade > 0.65
        ? 'rgba(128, 166, 98, 0.35)'
        : shade > 0.3
          ? 'rgba(72, 108, 60, 0.35)'
          : 'rgba(46, 70, 40, 0.35)';
    lctx.fillRect(x, y, 2, 5 + lrand() * 5);
  }
  const lawnMap = configure(lawnCanvas, true, 5, 5);

  const lawnRoughCanvas = document.createElement('canvas');
  lawnRoughCanvas.width = 256;
  lawnRoughCanvas.height = 256;
  const lrctx = lawnRoughCanvas.getContext('2d')!;
  lrctx.fillStyle = '#d4d4d4';
  lrctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2000; i++) {
    const v = 185 + Math.floor(lrand() * 55);
    lrctx.fillStyle = `rgb(${v},${v},${v})`;
    lrctx.fillRect(lrand() * 256, lrand() * 256, 3, 4);
  }
  const lawnRoughness = configure(lawnRoughCanvas, false, 5, 5);

  // 2. Oak Timber Albedo & Bump
  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 512;
  woodCanvas.height = 512;
  const wctx = woodCanvas.getContext('2d')!;
  const wrand = createSeededRandom(202);
  wctx.fillStyle = '#8b6a48';
  wctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 14 + (wrand() - 0.5) * 8;
    const lum = 115 + Math.floor(wave);
    wctx.fillStyle = `rgb(${lum + 22}, ${lum - 4}, ${lum - 36})`;
    wctx.fillRect(0, y, 512, 2);
  }
  for (let i = 0; i < 160; i++) {
    wctx.strokeStyle = 'rgba(54, 36, 20, 0.22)';
    wctx.lineWidth = 1 + wrand() * 1.5;
    wctx.beginPath();
    const y0 = wrand() * 512;
    wctx.moveTo(0, y0);
    wctx.bezierCurveTo(170, y0 + (wrand() - 0.5) * 18, 340, y0 + (wrand() - 0.5) * 18, 512, y0);
    wctx.stroke();
  }
  const woodMap = configure(woodCanvas, true, 1, 2);

  const woodBumpCanvas = document.createElement('canvas');
  woodBumpCanvas.width = 256;
  woodBumpCanvas.height = 256;
  const wbctx = woodBumpCanvas.getContext('2d')!;
  wbctx.fillStyle = '#808080';
  wbctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const v = 110 + Math.floor(Math.sin(y * 0.12) * 24 + wrand() * 22);
    wbctx.fillStyle = `rgb(${v},${v},${v})`;
    wbctx.fillRect(0, y, 256, 2);
  }
  const woodBump = configure(woodBumpCanvas, false, 1, 2);

  // 3. Sussex Sandstone Albedo & Bump
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const sctx = stoneCanvas.getContext('2d')!;
  const srand = createSeededRandom(303);
  sctx.fillStyle = '#c8bfb0';
  sctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4500; i++) {
    const x = srand() * 512;
    const y = srand() * 512;
    const r = 1 + srand() * 4;
    const c = 165 + Math.floor(srand() * 52);
    sctx.fillStyle = `rgba(${c}, ${c - 8}, ${c - 20}, 0.28)`;
    sctx.beginPath();
    sctx.arc(x, y, r, 0, Math.PI * 2);
    sctx.fill();
  }
  const stoneMap = configure(stoneCanvas, true, 2, 2);

  const stoneBumpCanvas = document.createElement('canvas');
  stoneBumpCanvas.width = 256;
  stoneBumpCanvas.height = 256;
  const sbctx = stoneBumpCanvas.getContext('2d')!;
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) {
    const v = 90 + Math.floor(srand() * 80);
    sbctx.fillStyle = `rgb(${v},${v},${v})`;
    sbctx.fillRect(srand() * 256, srand() * 256, 3, 3);
  }
  const stoneBump = configure(stoneBumpCanvas, false, 2, 2);

  // 4. Mulched Compost Soil Texture
  const soilCanvas = document.createElement('canvas');
  soilCanvas.width = 256;
  soilCanvas.height = 256;
  const soctx = soilCanvas.getContext('2d')!;
  const sorand = createSeededRandom(404);
  soctx.fillStyle = '#3b2b20';
  soctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3000; i++) {
    const x = sorand() * 256;
    const y = sorand() * 256;
    const v = 38 + Math.floor(sorand() * 44);
    soctx.fillStyle = `rgb(${v + 18}, ${v + 6}, ${v - 4})`;
    soctx.fillRect(x, y, 2 + sorand() * 3, 2 + sorand() * 2);
  }
  const soilMap = configure(soilCanvas, true, 3, 3);

  // 5. West Sussex Flint & Lime Mortar Wall Texture
  const flintCanvas = document.createElement('canvas');
  flintCanvas.width = 512;
  flintCanvas.height = 256;
  const fctx = flintCanvas.getContext('2d')!;
  const frand = createSeededRandom(505);
  fctx.fillStyle = '#c5beb1'; // Lime mortar
  fctx.fillRect(0, 0, 512, 256);
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 14; col++) {
      const cx = col * 38 + (row % 2) * 18 + (frand() - 0.5) * 6;
      const cy = row * 32 + 16 + (frand() - 0.5) * 4;
      const rx = 12 + frand() * 6;
      const ry = 9 + frand() * 4;
      const tone = 72 + Math.floor(frand() * 75);
      fctx.fillStyle = `rgb(${tone}, ${tone + 2}, ${tone + 6})`;
      fctx.beginPath();
      fctx.ellipse(cx, cy, rx, ry, (frand() - 0.5) * 0.4, 0, Math.PI * 2);
      fctx.fill();
      fctx.strokeStyle = 'rgba(235, 232, 224, 0.4)';
      fctx.lineWidth = 1.5;
      fctx.stroke();
    }
  }
  const flintWallMap = configure(flintCanvas, true, 4, 1);

  // 6. Soft Radial Contact Shadow Map
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const shctx = shadowCanvas.getContext('2d')!;
  const grad = shctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, 'rgba(12, 20, 22, 0.52)');
  grad.addColorStop(0.55, 'rgba(12, 20, 22, 0.22)');
  grad.addColorStop(1, 'rgba(12, 20, 22, 0)');
  shctx.fillStyle = grad;
  shctx.fillRect(0, 0, 256, 256);
  const contactShadowMap = new THREE.CanvasTexture(shadowCanvas);
  contactShadowMap.needsUpdate = true;
  created.push(contactShadowMap);

  return {
    lawnMap,
    lawnRoughness,
    woodMap,
    woodBump,
    stoneMap,
    stoneBump,
    soilMap,
    flintWallMap,
    contactShadowMap,
    dispose: () => {
      created.forEach((t) => t.dispose());
    },
  };
}
