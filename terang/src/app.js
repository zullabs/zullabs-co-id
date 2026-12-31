// app.js — beranda Studio Terang: satu kanvas 3D dipakai bergantian oleh hero dan bagian layanan.
import Lenis from '../../v3/vendor/lenis.mjs';
import { initSharedUI } from './ui.js';
import { createCetak } from './cetak.js';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

initSharedUI({ manageScroll: false });

let lenis = null;
if (!reduced) { lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: true }); root.classList.add('lenis'); }
// hentikan scroll halus saat menu atau pemutar terbuka
new MutationObserver(() => { document.body.classList.contains('no-scroll') ? lenis?.stop() : lenis?.start(); })
  .observe(document.body, { attributes: true, attributeFilter: ['class'] });

const nav = $('[data-nav]'), hero = $('[data-hero]'), layanan = $('[data-layanan]'), bioskop = $('[data-bioskop]');
const hosts = { hero: $('[data-host="hero"]'), layanan: $('[data-host="layanan"]') };
const items = $$('[data-item]'), caps = $$('[data-from]', hero), geser = $$('[data-geser]');
let scene = null, canvas = null, mode = 'hero', active = 0, p = 0;
const ptr = { x: 0, y: 0 }, tp = { x: 0, y: 0 };

function attach(next) {
  mode = next; hosts[mode].append(canvas);
  scene.size(hosts[mode].clientWidth, hosts[mode].clientHeight, mode);
}
try {
  canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  scene = createCetak(canvas, { reduced });
  attach('hero');
  const ro = new ResizeObserver(() => scene.size(hosts[mode].clientWidth, hosts[mode].clientHeight, mode));
  Object.values(hosts).forEach((h) => ro.observe(h));
  root.classList.add('gl-on');
} catch (err) { console.warn('[terang] WebGL tidak tersedia, memakai gambar Z', err); canvas?.remove(); scene = null; }

addEventListener('pointermove', (e) => {
  tp.x = (e.clientX / innerWidth) * 2 - 1; tp.y = (e.clientY / innerHeight) * 2 - 1;
}, { passive: true });

let last = performance.now(), lastY = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  lenis?.raf(now);
  const vh = innerHeight, y = scrollY;
  nav.classList.toggle('is-solid', y > 40);
  if (Math.abs(y - lastY) > 3) { nav.classList.toggle('is-hidden', y > 300 && y > lastY); lastY = y; }

  // hero: cetak
  const hr = hero.getBoundingClientRect(), q = clamp(-hr.top / Math.max(1, hr.height - vh));
  caps.forEach((el) => el.classList.toggle('is-on', q >= +el.dataset.from && q < +el.dataset.to));

  // bioskop: ruang gelap membuka sampai penuh layar
  const br = bioskop.getBoundingClientRect();
  if (br.top < vh && br.bottom > 0) bioskop.style.setProperty('--buka', reduced ? 1 : clamp((vh - br.top) / (vh * 0.85)).toFixed(4));

  // karya vertikal bergeser halus di dalam bingkainya
  if (!reduced) geser.forEach((el) => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) el.style.transform = `translate3d(0,${(((r.top + r.height / 2) / vh - 0.5) * -7).toFixed(2)}%,0) scale(1.08)`;
  });

  // layanan: lempeng yang dibaca menyala
  const lr = layanan.getBoundingClientRect();
  if (lr.top < vh && lr.bottom > 0) {
    const line = innerWidth < 820 ? vh * 0.68 : vh * 0.5;
    let best = 0, bd = Infinity;
    items.forEach((el, i) => { const r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - line); if (d < bd) { bd = d; best = i; } });
    active = best;
    items.forEach((el, i) => el.classList.toggle('is-active', i === active));
  }
  if (scene) {
    const want = lr.top < vh * 1.3 ? 'layanan' : 'hero';
    if (want !== mode) attach(want);
    const box = hosts[mode].getBoundingClientRect();
    if (box.top < vh && box.bottom > 0) {
      ptr.x += (tp.x - ptr.x) * Math.min(1, dt * 3); ptr.y += (tp.y - ptr.y) * Math.min(1, dt * 3);
      p = mode === 'hero' ? q * 0.6 : 0.58 + 0.12 * clamp((vh * 0.9 - lr.top) / (vh * 0.8));
      if (mode === 'hero') p = Math.min(p, 0.58);
      scene.update(p, dt, now / 1000, ptr, mode === 'layanan' ? (p > 0.66 ? active : 'z') : p > 0.53 ? 'z' : -1);
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
