// app.js — orkestrasi beranda v3.5: scroll halus, adegan cetak padat, HUD, teks, reveal, dan UI bersama.
import Lenis from './vendor/lenis.mjs';
import { initSharedUI } from './ui.js';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

initSharedUI({ manageScroll: false });

// ---------- scroll halus
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: { offset: 0 } });
  root.classList.add('lenis');
}

// ---------- nav: tersembunyi saat turun, muncul saat naik
const nav = $('[data-nav]');
let lastY = 0;
function onNav(y) {
  nav.classList.toggle('is-solid', y > innerHeight * 0.45);
  nav.classList.toggle('is-hidden', y > 220 && y > lastY + 3);
  if (y < lastY - 3) nav.classList.remove('is-hidden');
  lastY = y;
}

// ---------- reveal: clip dari bawah, sekali
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -6% 0px' });
$$('[data-r]').forEach((el, i) => { el.style.setProperty('--d', `${(i % 4) * 65}ms`); io.observe(el); });

// ---------- adegan cetak
const sec = $('[data-cetak]');
const canvas = $('[data-gl]');
const caps = $$('[data-from]', sec);
const pins = $$('[data-pin]', sec);
const hud = Object.fromEntries($$('[data-hud]', sec).map((el) => [el.dataset.hud, el]));
let scene = null, visible = true, pointer = { x: 0, y: 0 }, tp = { x: 0, y: 0 };

function progress() {
  const r = sec.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - innerHeight));
}

function setCaps(p) {
  caps.forEach((el) => {
    const on = p >= +el.dataset.from && p < +el.dataset.to;
    if (on !== el.classList.contains('is-on')) el.classList.toggle('is-on', on);
  });
}

function setHud(S, p) {
  const total = scene ? scene.totalLayers : 67;
  hud.layer.textContent = `${String(S.layer).padStart(3, '0')}/${String(total).padStart(3, '0')}`;
  hud.z.textContent = `${(Math.min(S.cut, 3) * 10).toFixed(2).padStart(5, '0')} mm`;
  hud.temp.textContent = `${Math.round(28 + 187 * S.heat)} °C`;
  hud.g.textContent = S.heat > 0.02
    ? `G1 X${(S.x * 10 + 60).toFixed(2)} Y${(S.z * 10 + 60).toFixed(2)} E${(S.layer * 0.0412).toFixed(4)}`
    : S.exp > 0.5 ? 'M84 ; motor dilepas · cetakan siap' : 'M107 ; kipas · mendingin';
  hud.bar.style.transform = `scaleX(${clamp(p / 0.5)})`;
  pins.forEach((el, i) => el.classList.toggle('is-on', S.active === i));
  sec.dataset.phase = S.heat > 0.02 ? 'cetak' : S.exp < 0.5 ? 'dingin' : 'pintu';
}

async function initScene() {
  if (!canvas) return;
  const ok = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
  if (!ok) { root.classList.add('no-gl'); return; }
  try {
    const { createCetak } = await import('./cetak.js');
    scene = createCetak(canvas, { reduced });
    const resize = () => scene.size(canvas.clientWidth, canvas.clientHeight);
    resize();
    new ResizeObserver(resize).observe(canvas);
    root.classList.add('gl-on');
  } catch (err) {
    console.error('[v3] adegan gagal', err);
    root.classList.add('no-gl');
    scene = null;
  }
}

new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '120px' }).observe(sec);
addEventListener('pointermove', (e) => {
  tp.x = (e.clientX / innerWidth) * 2 - 1; tp.y = (e.clientY / innerHeight) * 2 - 1;
}, { passive: true });

// ---------- satu loop
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  lenis?.raf(now);
  const y = lenis ? lenis.scroll : scrollY;
  onNav(y);
  if (visible) {
    const p = progress();
    setCaps(p);
    if (scene) {
      pointer.x += (tp.x - pointer.x) * Math.min(1, dt * 3);
      pointer.y += (tp.y - pointer.y) * Math.min(1, dt * 3);
      const S = scene.update(p, dt, now / 1000, pointer);
      setHud(S, p);
    }
  }
  requestAnimationFrame(frame);
}

// tautan #pintu menuju fase 4 pintu
$$('a[href="#pintu"]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  const top = sec.offsetTop + (sec.offsetHeight - innerHeight) * 0.64;
  lenis ? lenis.scrollTo(top, { duration: 1.2 }) : scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
}));

initScene().finally(() => {
  root.classList.add('is-ready');
  requestAnimationFrame(frame);
});
