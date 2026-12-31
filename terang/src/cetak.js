// cetak.js — versi Studio Terang: huruf Z dicetak di studio bercahaya, lalu terurai jadi 4 layanan.
// Satu pengendali: update(p) dengan p = progres section 0..1. Semua visual diturunkan dari p + waktu.
import * as THREE from 'three';
import { RoomEnvironment } from '../../v3/vendor/RoomEnvironment.js';

const W = 2.4, H = 3.0, B = 0.62, DX = 1.0, D = 0.72, LAYER = 0.045;
const OFF = 0.02; // geometri digeser naik sebesar bevel
// batas band mengikuti tepi bevel: atas batang bawah = B+OFF+bevel, bawah batang atas = H-B
const BANDS = [[-1, B + OFF + 0.024], [B + OFF + 0.024, H / 2], [H / 2, H - B - 0.004], [H - B - 0.004, 99]];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const lerp = (a, b, t) => a + (b - a) * t;

// Penampang Z pada ketinggian y → rentang x yang terisi (untuk jalur nozel).
function span(y) {
  if (y < B || y > H - B) return [-W / 2, W / 2];
  const t = (y - B) / (H - 2 * B), x0 = t * (W - DX) - W / 2;
  return [x0, x0 + DX];
}

function zGeometry() {
  const s = new THREE.Shape();
  const p = [[0, 0], [W, 0], [W, B], [DX, B], [W, H - B], [W, H], [0, H], [0, H - B], [W - DX, H - B], [0, B]];
  s.moveTo(...p[0]); p.slice(1).forEach((q) => s.lineTo(...q)); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 1 });
  g.translate(-W / 2, OFF, -D / 2);
  return g;
}

export function createCetak(canvas, { reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;

  const key = new THREE.DirectionalLight('#fff0dc', 2.0); key.position.set(4.5, 6.5, 4.2); scene.add(key);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 7; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 6, bottom: -4, near: 1, far: 20 });
  scene.add(new THREE.HemisphereLight('#fff3e0', '#e8c9a0', 0.55));
  const rim = new THREE.DirectionalLight('#ffe3c4', 1.0); rim.position.set(-5, 2.5, 1.5); scene.add(rim);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  // ---- Uniform bersama
  const U = {
    uCut: { value: 0 }, uHeat: { value: 1 }, uLayer: { value: LAYER },
    uHot: { value: new THREE.Color('#ff5b1f') }, uCap: { value: new THREE.Color('#d9cfbf') },
  };

  const geo = zGeometry();
  const world = new THREE.Group(); scene.add(world);

  // ---- 4 lempeng (pintu) dari geometri yang sama, dipotong per rentang tinggi
  const bands = BANDS.map(([min, max]) => {
    const own = { uMin: { value: min }, uMax: { value: max }, uGlow: { value: 0 }, uDim: { value: 0 }, uAccent: { value: new THREE.Color('#ff5b1f') } };
    const m = new THREE.MeshPhysicalMaterial({ color: '#f7f2e9', roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.55, sheen: 0.25, side: THREE.DoubleSide });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U, own);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vL;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = position;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vL;\nuniform float uCut,uHeat,uLayer,uMin,uMax,uGlow,uDim;\nuniform vec3 uHot,uCap,uAccent;')
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vL.y > uCut || vL.y < uMin || vL.y > uMax) discard;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat st = 0.5 + 0.5 * cos(6.28318 * vL.y / uLayer);\ndiffuseColor.rgb *= 0.86 + 0.14 * st;\ndiffuseColor.rgb = mix(diffuseColor.rgb, uAccent * (0.86 + 0.14 * st), uGlow);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat hb = smoothstep(0.16, 0.0, uCut - vL.y) * uHeat;\ntotalEmissiveRadiance += uHot * hb * 0.9;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif (!gl_FrontFacing) { vec3 c = mix(uCap, uHot * 1.15, max(uHeat, uGlow * 0.9)); gl_FragColor = linearToOutputTexel(vec4(c, 1.0)); }');
    };
    const mesh = new THREE.Mesh(geo, m);
    // bayangan ikut terpotong sesuai lapisan yang sudah tercetak
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
    dm.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uCut: U.uCut, uMin: own.uMin, uMax: own.uMax });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;\nuniform float uCut,uMin,uMax;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vL.y > uCut || vL.y < uMin || vL.y > uMax) discard;');
    };
    mesh.customDepthMaterial = dm; mesh.castShadow = true; mesh.receiveShadow = true;
    const pivot = new THREE.Group(); pivot.add(mesh); world.add(pivot);
    return { pivot, own, mid: (Math.max(min, 0) + Math.min(max, H)) / 2 };
  });

  // ---- Pratinjau slicer: tepi di atas potongan, jingga tipis
  const edgeMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uCut: U.uCut, uA: { value: 0.4 }, uCol: { value: new THREE.Vector3(0.86, 0.3, 0.06) } },
    vertexShader: 'varying float vy; void main(){ vy = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying float vy; uniform float uCut,uA; uniform vec3 uCol; void main(){ if (vy < uCut) discard; float f = 1.0 - smoothstep(0.0, 1.2, vy - uCut); gl_FragColor = vec4(uCol, uA * (0.25 + 0.75 * f)); }',
  });
  const ghost = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edgeMat);
  world.add(ghost);

  // ---- Bed printer
  const bed = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.14, 3.0), new THREE.MeshStandardMaterial({ color: '#efe8dc', roughness: 0.7, metalness: 0 }));
  bed.receiveShadow = true;
  bed.position.y = -0.07; world.add(bed);
  const grid = new THREE.GridHelper(5, 25, '#cfc4b2', '#dcd3c4'); grid.scale.z = 0.56; grid.position.y = 0.002; world.add(grid);
  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  const sx = sh.getContext('2d'), gr = sx.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(90,60,35,0.35)'); gr.addColorStop(1, 'rgba(90,60,35,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.004; world.add(shadow);

  // ---- Hotend + gantry
  const dark = new THREE.MeshStandardMaterial({ color: '#2a2825', metalness: 0.55, roughness: 0.38 });
  const brass = new THREE.MeshStandardMaterial({ color: '#caa04a', metalness: 1, roughness: 0.28 });
  const noz = new THREE.Group();
  const add = (g, m, y, rx = 0) => { const o = new THREE.Mesh(g, m); o.position.y = y; o.rotation.x = rx; noz.add(o); return o; };
  add(new THREE.ConeGeometry(0.085, 0.18, 20), brass, 0.1, Math.PI);
  add(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 6), brass, 0.21);
  add(new THREE.BoxGeometry(0.34, 0.2, 0.3), dark, 0.34);
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 12), dark, 0.58);
  add(new THREE.BoxGeometry(0.62, 0.36, 0.34), dark, 0.86);
  const tipGlow = add(new THREE.SphereGeometry(0.03, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffb48a' }), 0.012);
  const light = new THREE.PointLight('#ff6a2a', 3, 1.8, 2); light.position.y = 0.02; noz.add(light);
  world.add(noz);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.08, 0.08), dark); world.add(rail);
  const rail2 = rail.clone(); world.add(rail2);

  // ---- State
  let w = 1, h = 1, mode = 'hero', dist = 0, intro = 0, theta = -0.55, phi = 0.3, ty = 1.5, k = 1;
  const S = { cut: 0, heat: 1, exp: 0, active: -1, layer: 0, x: 0, z: 0, glow: [0, 0, 0, 0], dim: [0, 0, 0, 0] };
  const tmp = new THREE.Vector3();

  function size(width, height, m = mode) {
    w = Math.max(1, width); h = Math.max(1, height); if (m !== mode) dist = 0; mode = m;
    const mobile = window.innerWidth < 820, hero = mode === 'hero';
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (!hero) camera.clearViewOffset(); else if (mobile) camera.setViewOffset(w, h, 0, h * 0.2, w, h); else camera.setViewOffset(w, h, -w * 0.225, 0, w, h);
    camera.updateProjectionMatrix();
    const tf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const usableW = !hero ? 0.98 : mobile ? 0.92 : 0.56, usableH = !hero ? 1.06 : mobile ? 0.6 : 0.86;
    k = Math.max(5.6 / 2 / (tf * usableH), 4.0 / 2 / (tf * camera.aspect * usableW));
  }

  function update(p, dt, time, pointer = { x: 0, y: 0 }, active = -1) {
    const printP = clamp(p / 0.5), coolP = clamp((p - 0.5) / 0.08), expP = ease(clamp((p - 0.58) / 0.12));
    intro = reduced ? 1 : Math.min(1, intro + dt / 3.6);
    const introCut = B * 0.92 * ease(intro);
    S.cut = Math.max(introCut, printP * (H + 0.08));
    S.heat = 1 - coolP;
    S.exp = expP;
    S.layer = Math.min(Math.ceil(H / LAYER), Math.max(1, Math.ceil(Math.min(S.cut, H) / LAYER)));
    S.active = active;
    U.uCut.value = S.cut; U.uHeat.value = S.heat;
    edgeMat.uniforms.uA.value = 0.42 * S.heat;

    // lempeng terurai: naik berjarak + kipas kecil
    bands.forEach((b, i) => {
      b.pivot.position.y = expP * i * 0.5;
      b.pivot.position.x = expP * (i % 2 ? 0.18 : -0.18);
      b.pivot.rotation.y = expP * (i - 1.5) * 0.22;
      const g = S.active === i || (S.active === 'z' && (i === 1 || i === 2)) ? 1 : 0, dm = S.active >= 0 && S.active < 4 && S.active !== i ? 1 : 0;
      S.glow[i] += (g - S.glow[i]) * Math.min(1, dt * 6); S.dim[i] += (dm - S.dim[i]) * Math.min(1, dt * 6);
      b.own.uGlow.value = S.glow[i]; b.own.uDim.value = S.dim[i];
    });
    ghost.visible = S.heat > 0.01 && S.cut < H;
    shadow.material.opacity = 0.35 + 0.65 * clamp(S.cut / H) - 0.5 * expP;

    // nozel menelusuri tepi penampang
    const y = Math.min(S.cut, H);
    const [a, c] = span(Math.max(0.01, y - 0.01));
    const iw = c - a - 0.04, id = D - 0.04, per = 2 * (iw + id);
    let s = reduced ? 0 : ((time * 2.6) % per);
    if (s < iw) { S.x = a + 0.02 + s; S.z = D / 2 - 0.02; }
    else if ((s -= iw) < id) { S.x = c - 0.02; S.z = D / 2 - 0.02 - s; }
    else if ((s -= id) < iw) { S.x = c - 0.02 - s; S.z = -D / 2 + 0.02; }
    else { s -= iw; S.x = a + 0.02; S.z = -D / 2 + 0.02 + s; }
    const away = ease(coolP);
    noz.position.set(lerp(S.x, W / 2 + 2.2, away), y - 0.012 + away * 3.2, lerp(S.z, 0, away));
    tipGlow.material.color.setRGB(1, lerp(0.7, 0.35, away), lerp(0.54, 0.2, away));
    light.intensity = 3 * S.heat;
    rail.position.set(0.3, noz.position.y + 0.86, noz.position.z - 0.26);
    rail2.position.set(0.3, noz.position.y + 0.86, noz.position.z + 0.26);
    noz.visible = rail.visible = rail2.visible = away < 0.999;

    // kamera
    const tTheta = lerp(-0.55, -0.18, printP) + expP * 0.62 + pointer.x * 0.07 + (reduced ? 0 : Math.sin(time * 0.25) * 0.03);
    const tPhi = lerp(0.34, 0.2, printP) - expP * 0.06 + pointer.y * 0.04;
    const tTy = lerp(1.45, 1.55, printP) + expP * 0.7;
    const tDist = k * (0.78 + 0.12 * printP + 0.3 * expP);
    const f = reduced ? 1 : Math.min(1, dt * 4);
    theta += (tTheta - theta) * f; phi += (tPhi - phi) * f; ty += (tTy - ty) * f; dist = dist ? dist + (tDist - dist) * f : tDist;
    camera.position.set(Math.sin(theta) * Math.cos(phi) * dist, ty + Math.sin(phi) * dist, Math.cos(theta) * Math.cos(phi) * dist);
    camera.lookAt(0, ty, 0);
    renderer.render(scene, camera);
    return S;
  }

  // posisi layar label tiap lempeng (px), untuk teks DOM yang menempel ke 3D
  function anchors() {
    return bands.map((b) => {
      tmp.set(W / 2 + 0.25, b.mid, 0).applyMatrix4(b.pivot.matrixWorld).project(camera);
      return { x: (tmp.x * 0.5 + 0.5) * w, y: (-tmp.y * 0.5 + 0.5) * h };
    });
  }

  return { size, update, anchors, totalLayers: Math.ceil(H / LAYER), dispose: () => renderer.dispose() };
}
