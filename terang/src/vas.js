// vas.js — halaman Cetak 3D: vas parametrik yang tercetak dari bawah ke atas dan bisa dirancang pengunjung.
import * as THREE from 'three';
import { reduced } from './sub.js';
import { WA_NUMBER } from './ui.js';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const host = $('[data-vas-gl]'), pesan = $('[data-vas-pesan]');
const nilai = { tinggi: 15, sirip: 12, puntir: 80, lekuk: 60, warna: 'oranye' };
const SEG = 288, BARIS = 90, TEBAL = 0.24;
const halus = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const jari = (t, v) => 2.7 + (v.lekuk / 100) * 2.5 * Math.sin(Math.PI * Math.min(1, t * 1.12)) ** 1.25 + 1.0 * halus(0.8, 1, t);
const jariDi = (t, a, v) => jari(t, v) * (1 + 0.075 * Math.cos(v.sirip * (a + (v.puntir * Math.PI / 180) * t)));

function perbarui() {
  $$('[data-vas]').forEach((i) => { nilai[i.dataset.vas] = +i.value; $(`[data-out="${i.dataset.vas}"]`).textContent = i.value + i.dataset.satuan; });
  const t = `Halo Zul Labs, saya merancang vas di situs Anda: tinggi ${nilai.tinggi} cm, ${nilai.sirip} sirip, puntiran ${nilai.puntir}°, lekuk ${nilai.lekuk}%, warna ${nilai.warna}. Mohon perkiraan harganya.`;
  pesan.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
}
let bentuk = () => {}, cat = () => {};
$$('[data-vas]').forEach((i) => i.addEventListener('input', () => { perbarui(); bentuk(); }));
$$('[data-warna]').forEach((b) => b.addEventListener('click', () => {
  $$('[data-warna]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  nilai.warna = b.dataset.nama; cat(b.dataset.warna); perbarui();
}));
perbarui();

try {
  const kanvas = document.createElement('canvas'); kanvas.setAttribute('aria-hidden', 'true');
  const R = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.localClippingEnabled = true;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.NoToneMapping;
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(26, 1, 1, 200);
  S.add(new THREE.HemisphereLight('#fffaf0', '#c9a988', 1.7));
  const L = new THREE.DirectionalLight('#fff4e2', 2.6); L.position.set(-14, 26, 16); L.castShadow = true;
  L.shadow.mapSize.set(2048, 2048); L.shadow.radius = 7; L.shadow.bias = -0.0006; L.shadow.normalBias = 0.06;
  Object.assign(L.shadow.camera, { left: -18, right: 18, top: 24, bottom: -14, near: 5, far: 70 }); S.add(L);
  const isi = new THREE.DirectionalLight('#ffd9bd', 0.7); isi.position.set(18, 8, -8); S.add(isi);
  const lantai = new THREE.Mesh(new THREE.CircleGeometry(70, 48), new THREE.ShadowMaterial({ color: '#5b4028', opacity: 0.3 }));
  lantai.rotation.x = -Math.PI / 2; lantai.receiveShadow = true; S.add(lantai);

  const bidang = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), uTop = { value: 0 }, uPanas = { value: 1 };
  const M = new THREE.MeshStandardMaterial({ color: '#ff5b1f', roughness: 0.55, side: THREE.DoubleSide, clippingPlanes: [bidang], clipShadows: true });
  M.onBeforeCompile = (s) => {
    s.uniforms.uTop = uTop; s.uniforms.uPanas = uPanas;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vTinggi;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTinggi = position.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTinggi; uniform float uTop, uPanas;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float fase = vTinggi * 28.0; float pudar = 1.0 - smoothstep(0.7, 2.4, fwidth(fase));
        normal = normalize(normal + (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz * sin(fase) * 0.3 * pudar);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.42, 0.1) * uPanas * smoothstep(0.55, 0.0, uTop - vTinggi);');
  };
  // jaring: luar naik, bibir, dalam turun; titik sambungan dipakai bersama supaya tidak ada garis jahitan
  const JB = BARIS * 2 + 2, pos = new Float32Array(JB * SEG * 3), idx = [];
  for (let j = 0; j < JB - 1; j++) for (let i = 0; i < SEG; i++) {
    const a = j * SEG + i, b = j * SEG + (i + 1) % SEG, c = a + SEG, d = b + SEG; idx.push(a, c, b, b, c, d);
  }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.setIndex(idx);
  const vas = new THREE.Mesh(G, M); vas.castShadow = vas.receiveShadow = true; vas.frustumCulled = false; S.add(vas);
  const nozel = new THREE.Group(), kuning = new THREE.MeshStandardMaterial({ color: '#c79a4b', roughness: 0.35, metalness: 0.35 });
  const ujung = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.12, 0.9, 24), kuning); ujung.position.y = 0.45;
  const badan = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.1, 6), kuning); badan.position.y = 1.4;
  const leher = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 3, 24), new THREE.MeshStandardMaterial({ color: '#3a352d', roughness: 0.5 })); leher.position.y = 3.3;
  nozel.add(ujung, badan, leher); nozel.children.forEach((m) => { m.castShadow = true; }); S.add(nozel);

  bentuk = () => {
    const H = nilai.tinggi; let k = 0;
    for (let j = 0; j < JB; j++) {
      const dalam = j > BARIS, pusat = j === 0 || j === JB - 1;
      const t = pusat ? (dalam ? 0.02 : 0) : dalam ? Math.max(0.02, (JB - 2 - j) / (BARIS - 1)) : (j - 1) / (BARIS - 1);
      for (let i = 0; i < SEG; i++) {
        const a = (i / SEG) * Math.PI * 2, r = pusat ? 0 : jariDi(t, a, nilai) - (dalam ? TEBAL : 0);
        pos[k++] = Math.cos(a) * r; pos[k++] = t * H; pos[k++] = Math.sin(a) * r;
      }
    }
    G.attributes.position.needsUpdate = true; G.computeVertexNormals(); perlu = true;
  };
  cat = (h) => { M.color.set(h); perlu = true; };
  let perlu = true, maju = reduced ? 1 : 0, putar = 0.4, laju = 0, tarik = null, tampak = true;
  bentuk();
  const ukur = () => {
    const w = host.clientWidth, h = host.clientHeight; R.setSize(w, h, false); C.aspect = w / h;
    const d = 29 / Math.min(1, (w / h) * 1.35) * 1.9; C.position.set(0, 9 + d * 0.27, d); C.lookAt(0, 9.6, 0); C.updateProjectionMatrix(); perlu = true;
  };
  host.append(kanvas); host.classList.add('is-hidup'); new ResizeObserver(ukur).observe(host); ukur();
  new IntersectionObserver((e) => { tampak = e[0].isIntersecting; }).observe(host);
  kanvas.addEventListener('pointerdown', (e) => { tarik = e.clientX; kanvas.setPointerCapture(e.pointerId); });
  kanvas.addEventListener('pointermove', (e) => { if (tarik === null) return; laju = (e.clientX - tarik) * 0.009; putar += laju; tarik = e.clientX; perlu = true; });
  ['pointerup', 'pointercancel'].forEach((n) => kanvas.addEventListener(n, () => { tarik = null; }));
  let akhir = performance.now();
  const gambar = (now) => {
    const dt = Math.min(0.05, (now - akhir) / 1000); akhir = now;
    if (tampak) {
      if (maju < 1) maju = Math.min(1, maju + dt / 5);
      if (!reduced && tarik === null) { laju *= 0.94; putar += laju + dt * 0.16; }
      if (perlu || !reduced) {
        const H = nilai.tinggi, y = maju >= 1 ? H + 1 : 0.15 + H * maju, a = now * 0.009;
        vas.rotation.y = putar; bidang.constant = y; uTop.value = y; uPanas.value = maju >= 1 ? 0 : 0.8;
        nozel.visible = maju < 1;
        if (nozel.visible) { const t = Math.min(1, maju), r = jariDi(t, a, nilai) - TEBAL / 2; nozel.position.set(Math.cos(a - putar) * r, y, Math.sin(a - putar) * r); }
        R.render(S, C); perlu = false;
      }
    }
    requestAnimationFrame(gambar);
  };
  requestAnimationFrame(gambar);
} catch (err) { $('[data-vas-ruang]').classList.add('tanpa-3d'); console.warn('[vas] WebGL tidak tersedia, memakai foto', err); }
