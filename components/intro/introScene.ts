import * as THREE from "three";

const INK = 0x0a0a0b;
const PAPER = 0xf1ede4;
const SHU = 0xc2452d;

export interface IntroSceneState {
  cameraZ: number;
  gateOpen: number;
  photoOpacity: number;
  photoScale: number;
  plaqueZ: number;
  plaqueRotX: number;
  plaqueRotY: number;
  plaqueScale: number;
  ringRot: number;
  sealScale: number;
  sheen: number;
  exposure: number;
  exit: number;
  pointerX: number;
  pointerY: number;
}

export interface IntroSceneController {
  state: IntroSceneState;
  resize: () => void;
  dispose: () => void;
}

export interface IntroSceneOptions {
  photoUrl: string;
}

type Ctx = CanvasRenderingContext2D;

function roundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function normaliseShapeUV(
  geometry: THREE.BufferGeometry,
  width: number,
  height: number
) {
  const position = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  if (!position || !uv) return;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(
      i,
      (position.getX(i) + width / 2) / width,
      (position.getY(i) + height / 2) / height
    );
  }
  uv.needsUpdate = true;
}

function roundRectPath(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: Ctx, w: number, h: number) => void
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawPlaqueFace(ctx: Ctx, w: number, h: number) {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#f5f1e8");
  bg.addColorStop(0.55, "#f1ede4");
  bg.addColorStop(1, "#e2ddd0");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle paper fibres
  ctx.save();
  ctx.globalAlpha = 0.04;
  ctx.strokeStyle = "#0a0a0b";
  ctx.lineWidth = 1;
  for (let i = 0; i < 90; i++) {
    const y = (i / 90) * h + ((i * 37) % 13);
    ctx.beginPath();
    ctx.moveTo(((i * 97) % w) * 0.8, y);
    ctx.lineTo((((i * 97) % w) * 0.8) + 120, y + ((i * 19) % 11) - 5);
    ctx.stroke();
  }
  ctx.restore();

  // Frame
  const m = 76;
  ctx.strokeStyle = "rgba(10,10,11,0.22)";
  ctx.lineWidth = 4;
  roundRectPath(ctx, m, m, w - m * 2, h - m * 2, 72);
  ctx.stroke();

  ctx.strokeStyle = "rgba(10,10,11,0.10)";
  ctx.lineWidth = 2;
  roundRectPath(ctx, m + 18, m + 18, w - (m + 18) * 2, h - (m + 18) * 2, 56);
  ctx.stroke();

  // Kanji
  ctx.fillStyle = "#0a0a0b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font =
    '500 520px "Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", "Songti SC", serif';
  ctx.fillText("夜", w / 2, h / 2 - 18);

  // Small typography
  ctx.font = '600 28px ui-monospace, "SFMono-Regular", Menlo, monospace';
  ctx.fillStyle = "rgba(10,10,11,0.55)";
  ctx.textAlign = "left";
  ctx.fillText("YORU", m + 34, m + 56);
  ctx.textAlign = "right";
  ctx.font =
    '500 28px "Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif';
  ctx.fillText("夜の仕事", w - m - 34, m + 56);

  ctx.strokeStyle = "rgba(10,10,11,0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(m + 34, h - m - 86);
  ctx.lineTo(w - m - 34, h - m - 86);
  ctx.stroke();

  ctx.font = '500 24px ui-monospace, "SFMono-Regular", Menlo, monospace';
  ctx.fillStyle = "rgba(10,10,11,0.45)";
  ctx.textAlign = "left";
  ctx.fillText("AFTER DARK — 02", m + 34, h - m - 42);
  ctx.textAlign = "right";
  ctx.fillText("TOKYO", w - m - 34, h - m - 42);
}

function drawSealFace(ctx: Ctx, w: number, h: number) {
  ctx.fillStyle = "#c2452d";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(241,237,228,0.55)";
  ctx.lineWidth = 6;
  roundRectPath(ctx, 16, 16, w - 32, h - 32, 16);
  ctx.stroke();

  ctx.fillStyle = "#f1ede4";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font =
    '500 132px "Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif';
  ctx.fillText("灯", w / 2, h / 2 + 4);
}

function drawGate(ctx: Ctx, w: number, h: number) {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#111114");
  bg.addColorStop(0.5, "#0c0c0f");
  bg.addColorStop(1, "#08080a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const sheen = ctx.createLinearGradient(0, 0, w, 0);
  sheen.addColorStop(0, "rgba(241,237,228,0.025)");
  sheen.addColorStop(0.55, "rgba(241,237,228,0.08)");
  sheen.addColorStop(1, "rgba(241,237,228,0.02)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  const inset = 36;
  ctx.strokeStyle = "rgba(241,237,228,0.30)";
  ctx.lineWidth = 6;
  ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);

  ctx.strokeStyle = "rgba(241,237,228,0.13)";
  ctx.lineWidth = 3;
  for (let i = 1; i <= 2; i++) {
    const x = inset + ((w - inset * 2) * i) / 3;
    ctx.beginPath();
    ctx.moveTo(x, inset);
    ctx.lineTo(x, h - inset);
    ctx.stroke();
  }
  for (let j = 1; j <= 7; j++) {
    const y = inset + ((h - inset * 2) * j) / 8;
    ctx.beginPath();
    ctx.moveTo(inset, y);
    ctx.lineTo(w - inset, y);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(241,237,228,0.2)";
  ctx.fillRect(w - 16, inset, 4, h - inset * 2);
  ctx.fillStyle = "rgba(10,10,11,0.5)";
  ctx.fillRect(0, h - 14, w, 14);
}

function makeEnvironmentTexture() {
  const texture = makeCanvasTexture(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#51515c");
    g.addColorStop(0.4, "#232329");
    g.addColorStop(0.62, "#0d0d10");
    g.addColorStop(1, "#040405");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const key = ctx.createRadialGradient(
      w * 0.72,
      h * 0.28,
      0,
      w * 0.72,
      h * 0.28,
      h * 0.36
    );
    key.addColorStop(0, "rgba(255,248,240,0.95)");
    key.addColorStop(0.32, "rgba(255,248,240,0.35)");
    key.addColorStop(1, "rgba(255,248,240,0)");
    ctx.fillStyle = key;
    ctx.fillRect(0, 0, w, h);

    const red = ctx.createRadialGradient(
      w * 0.18,
      h * 0.64,
      0,
      w * 0.18,
      h * 0.64,
      h * 0.32
    );
    red.addColorStop(0, "rgba(194,69,45,0.5)");
    red.addColorStop(1, "rgba(194,69,45,0)");
    ctx.fillStyle = red;
    ctx.fillRect(0, 0, w, h);

    // Soft distant light strips
    for (const [x, a] of [
      [0.1, 0.22],
      [0.88, 0.3],
      [0.55, 0.12],
    ] as const) {
      const strip = ctx.createLinearGradient(w * x, 0, w * x, h * 0.62);
      strip.addColorStop(0, `rgba(241,237,228,${a})`);
      strip.addColorStop(1, "rgba(241,237,228,0)");
      ctx.fillStyle = strip;
      ctx.fillRect(w * x - 6, 0, 12, h * 0.62);
    }
  });
  texture.mapping = THREE.EquirectangularReflectionMapping;
  return texture;
}

function loadImage(url: string, timeoutMs = 700): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (typeof Image === "undefined") {
      resolve(null);
      return;
    }
    let done = false;
    const img = new Image();
    img.decoding = "async";
    const finish = (value: HTMLImageElement | null) => {
      if (done) return;
      done = true;
      resolve(value);
    };
    const timer = window.setTimeout(() => finish(null), timeoutMs);
    img.onload = () => {
      window.clearTimeout(timer);
      finish(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      finish(null);
    };
    img.src = url;
  });
}

async function loadPhotoTexture(
  url: string,
  anisotropy: number
): Promise<THREE.CanvasTexture | null> {
  const img = await loadImage(url);
  if (!img) return null;
  const scale = Math.min(1, 1600 / Math.max(1, img.naturalWidth));
  const w = Math.max(2, Math.round(img.naturalWidth * scale));
  const h = Math.max(2, Math.round(img.naturalHeight * scale));
  const texture = makeCanvasTexture(w, h, (ctx) => {
    try {
      ctx.filter = "grayscale(1) contrast(1.08) brightness(0.82)";
    } catch {
      // Filter unsupported; use the original pixels.
    }
    ctx.drawImage(img, 0, 0, w, h);
    ctx.filter = "none";

    const vignette = ctx.createLinearGradient(0, 0, 0, h);
    vignette.addColorStop(0, "rgba(10,10,11,0.28)");
    vignette.addColorStop(0.45, "rgba(10,10,11,0.06)");
    vignette.addColorStop(1, "rgba(10,10,11,0.58)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, w, h);
  });
  texture.anisotropy = anisotropy;
  return texture;
}

const initialState = (): IntroSceneState => ({
  cameraZ: 15.8,
  gateOpen: 0,
  photoOpacity: 0,
  photoScale: 1.15,
  plaqueZ: -3.2,
  plaqueRotX: 0.26,
  plaqueRotY: -0.95,
  plaqueScale: 0.82,
  ringRot: -1.7,
  sealScale: 0,
  sheen: -1,
  exposure: 0.35,
  exit: 0,
  pointerX: 0,
  pointerY: 0,
});

export async function createIntroScene(
  canvas: HTMLCanvasElement,
  options: IntroSceneOptions
): Promise<IntroSceneController> {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(INK, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const state = initialState();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  scene.fog = new THREE.FogExp2(INK, 0.028);

  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 80);
  camera.position.set(0, 0, state.cameraZ);

  const envTexture = makeEnvironmentTexture();
  envTexture.anisotropy = maxAniso;
  scene.environment = envTexture;

  const hemi = new THREE.HemisphereLight(PAPER, INK, 0.5);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4ea, 2.1);
  keyLight.position.set(3.4, 4.1, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(SHU, 1.5);
  rimLight.position.set(-4.4, -1.2, -2.2);
  scene.add(rimLight);

  const sheenLight = new THREE.PointLight(0xfff2e4, 0, 11, 1.7);
  sheenLight.position.set(2.4, 1.5, 3.4);
  scene.add(sheenLight);

  const stage = new THREE.Group();
  scene.add(stage);

  // ---------- Lacquer plaque ----------
  const plaque = new THREE.Group();
  stage.add(plaque);

  const plaqueW = 3.15;
  const plaqueH = 3.4;
  const plaqueD = 0.42;
  const plaqueR = 0.42;

  const bodyGeo = new THREE.ExtrudeGeometry(
    roundedRectShape(plaqueW, plaqueH, plaqueR),
    {
      depth: plaqueD,
      bevelEnabled: true,
      bevelThickness: 0.075,
      bevelSize: 0.075,
      bevelSegments: 5,
      curveSegments: 20,
      steps: 1,
    }
  );
  bodyGeo.translate(0, 0, -plaqueD / 2);
  bodyGeo.computeBoundingBox();
  const frontZ = bodyGeo.boundingBox?.max.z ?? plaqueD / 2 + 0.075;

  const lacquerMat = new THREE.MeshPhysicalMaterial({
    color: 0x121216,
    roughness: 0.24,
    metalness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.9,
  });
  plaque.add(new THREE.Mesh(bodyGeo, lacquerMat));

  const faceW = plaqueW - 0.3;
  const faceH = plaqueH - 0.3;
  const faceGeo = new THREE.ShapeGeometry(
    roundedRectShape(faceW, faceH, plaqueR - 0.12),
    20
  );
  normaliseShapeUV(faceGeo, faceW, faceH);
  const faceTexture = makeCanvasTexture(1024, 1092, drawPlaqueFace);
  faceTexture.anisotropy = maxAniso;
  const faceMat = new THREE.MeshPhysicalMaterial({
    map: faceTexture,
    roughness: 0.52,
    metalness: 0.02,
    clearcoat: 0.42,
    clearcoatRoughness: 0.35,
    envMapIntensity: 0.55,
  });
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  faceMesh.position.z = frontZ + 0.006;
  plaque.add(faceMesh);

  // ---------- Shu seal block ----------
  const seal = new THREE.Group();
  seal.position.set(1.27, -1.31, frontZ - 0.02);
  seal.rotation.z = -0.04;
  plaque.add(seal);

  const sealGeo = new THREE.ExtrudeGeometry(
    roundedRectShape(0.64, 0.64, 0.14),
    {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.028,
      bevelSize: 0.028,
      bevelSegments: 3,
      curveSegments: 12,
      steps: 1,
    }
  );
  sealGeo.translate(0, 0, -0.04);
  sealGeo.computeBoundingBox();
  const sealFrontZ = sealGeo.boundingBox?.max.z ?? 0.14;
  const sealMat = new THREE.MeshPhysicalMaterial({
    color: SHU,
    roughness: 0.34,
    metalness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.7,
  });
  seal.add(new THREE.Mesh(sealGeo, sealMat));

  const sealFaceGeo = new THREE.ShapeGeometry(
    roundedRectShape(0.52, 0.52, 0.1),
    12
  );
  normaliseShapeUV(sealFaceGeo, 0.52, 0.52);
  const sealFaceTexture = makeCanvasTexture(256, 256, drawSealFace);
  sealFaceTexture.anisotropy = maxAniso;
  const sealFaceMat = new THREE.MeshPhysicalMaterial({
    map: sealFaceTexture,
    roughness: 0.45,
    metalness: 0,
    clearcoat: 0.5,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.4,
  });
  const sealFace = new THREE.Mesh(sealFaceGeo, sealFaceMat);
  sealFace.position.z = sealFrontZ + 0.004;
  seal.add(sealFace);

  // ---------- Ring reticle ----------
  const ringGroup = new THREE.Group();
  ringGroup.position.z = -0.28;
  stage.add(ringGroup);

  const ringGeometry = new THREE.TorusGeometry(2.62, 0.011, 6, 140);
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: PAPER,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  ringGroup.add(new THREE.Mesh(ringGeometry, ringMaterial));

  const markerGeometry = new THREE.SphereGeometry(0.052, 16, 12);
  const markerMaterial = new THREE.MeshBasicMaterial({
    color: SHU,
    transparent: true,
    opacity: 0.9,
  });
  const marker = new THREE.Mesh(markerGeometry, markerMaterial);
  marker.position.set(2.62, 0, 0);
  ringGroup.add(marker);

  // ---------- Shoji gates ----------
  const gateGroup = new THREE.Group();
  scene.add(gateGroup);

  const gateTexture = makeCanvasTexture(384, 1024, drawGate);
  gateTexture.anisotropy = maxAniso;
  const gateMaterial = new THREE.MeshPhysicalMaterial({
    map: gateTexture,
    roughness: 0.5,
    metalness: 0.16,
    clearcoat: 0.55,
    clearcoatRoughness: 0.32,
    envMapIntensity: 0.55,
    side: THREE.DoubleSide,
  });
  const gateGeometry = new THREE.BoxGeometry(2.1, 5.6, 0.08);
  const gateEdges = new THREE.EdgesGeometry(gateGeometry);
  const gateEdgeMaterial = new THREE.LineBasicMaterial({
    color: PAPER,
    transparent: true,
    opacity: 0.22,
  });

  const makeGate = () => {
    const gate = new THREE.Mesh(gateGeometry, gateMaterial);
    const edges = new THREE.LineSegments(gateEdges, gateEdgeMaterial);
    gate.add(edges);
    gateGroup.add(gate);
    return gate;
  };
  const gateLeft = makeGate();
  const gateRight = makeGate();
  gateLeft.position.z = 1.05;
  gateRight.position.z = 1.05;

  // ---------- Photographic depth plate ----------
  let photoMesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> | null =
    null;
  const photoTexture = await loadPhotoTexture(options.photoUrl, maxAniso);
  if (photoTexture) {
    const photoGeometry = new THREE.PlaneGeometry(34, 20);
    const photoMaterial = new THREE.MeshBasicMaterial({
      map: photoTexture,
      color: 0xd2cec6,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: true,
      toneMapped: false,
    });
    photoMesh = new THREE.Mesh(photoGeometry, photoMaterial);
    photoMesh.position.set(0, 0.2, -5.2);
    photoMesh.renderOrder = -5;
    scene.add(photoMesh);
  }

  const resize = () => {
    const width = Math.max(1, canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, canvas.clientHeight || window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  const smooth = { x: 0, y: 0 };
  let disposed = false;
  let raf = 0;
  let last = performance.now();

  const draw = (time: number) => {
    const aspect = camera.aspect;
    const portrait = aspect < 0.85;
    const zScale = portrait ? 1.6 : 1;

    camera.position.set(
      smooth.x * 0.22,
      smooth.y * 0.16,
      state.cameraZ * zScale * (1 - state.exit * 0.08)
    );
    camera.lookAt(0, 0, 0);
    renderer.toneMappingExposure = state.exposure;

    stage.scale.setScalar(1);
    stage.position.set(portrait ? 0 : 1.95, portrait ? 0.9 : 0.2, 0);

    plaque.position.set(
      0,
      Math.sin(time * 1.05) * 0.035,
      state.plaqueZ
    );
    plaque.scale.setScalar(Math.max(0.001, state.plaqueScale));
    plaque.rotation.set(
      state.plaqueRotX - smooth.y * 0.06 + Math.sin(time * 0.8) * 0.014,
      state.plaqueRotY + smooth.x * 0.1 + Math.sin(time * 0.6) * 0.018,
      Math.sin(time * 0.7) * 0.01
    );

    ringGroup.rotation.z = state.ringRot + smooth.x * 0.04;
    ringGroup.position.set(0, 0, -0.28 - state.exit * 0.4);
    (
      ringGroup.children[0] as THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>
    ).material.opacity = 0.3 * (0.6 + 0.4 * Math.min(1, state.gateOpen));

    seal.scale.setScalar(Math.max(0.0001, state.sealScale));

    const gateScale = portrait ? 1.75 : 1;
    const gateShift = (portrait ? 1.8 : 2.7) * state.gateOpen;
    const gateY = portrait ? 0.35 : 0.05;
    gateLeft.scale.setScalar(gateScale);
    gateRight.scale.setScalar(gateScale);
    gateLeft.position.set((-1.05 - gateShift) * gateScale, gateY, 3.8);
    gateRight.position.set((1.05 + gateShift) * gateScale, gateY, 3.8);
    gateLeft.rotation.y = 0.5 * state.gateOpen;
    gateRight.rotation.y = -0.5 * state.gateOpen;

    if (photoMesh) {
      const material = photoMesh.material;
      material.opacity = state.photoOpacity;
      photoMesh.scale.setScalar(state.photoScale);
      photoMesh.position.x = -smooth.x * 0.22;
      photoMesh.position.y = 0.2 + smooth.y * 0.16;
    }

    sheenLight.position.x = state.sheen * 4.2;
    sheenLight.intensity = 4.2 * Math.min(1, state.exposure);

    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    if (disposed) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    const k = 1 - Math.exp(-dt * 7);
    smooth.x += (state.pointerX - smooth.x) * k;
    smooth.y += (state.pointerY - smooth.y) * k;
    draw(now / 1000);
    raf = window.requestAnimationFrame(loop);
  };
  raf = window.requestAnimationFrame(loop);

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    window.cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);

    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();

    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      const material = mesh.material;
      if (material) {
        const list = Array.isArray(material) ? material : [material];
        for (const item of list) {
          materials.add(item);
          const mapped = item as THREE.MeshStandardMaterial;
          if (mapped.map) textures.add(mapped.map);
        }
      }
    });

    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    textures.forEach((texture) => texture.dispose());
    envTexture.dispose();
    scene.environment = null;
    scene.clear();
    renderer.dispose();
  };

  return { state, resize, dispose };
}
