// sub.js — skrip ringan subhalaman: gulir halus, jalur karya mendatar (Video), demo hidup (Web).
import Lenis from '../../v3/vendor/lenis.mjs';
import { initSharedUI } from './ui.js';
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
initSharedUI({ manageScroll: true });

let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: true });
  document.documentElement.classList.add('lenis');
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  new MutationObserver(() => { document.body.classList.contains('no-scroll') ? lenis.stop() : lenis.start(); })
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

// Video: gulir ke bawah menggeser karya ke samping. HP dan gerak-dikurangi memakai susunan biasa.
const rel = $('[data-rel]');
if (rel) {
  const jalur = $('[data-jalur]', rel), lebar = matchMedia('(min-width:820px)');
  let jarak = 0;
  const pasang = () => {
    const on = lebar.matches && !reduced;
    rel.classList.toggle('is-jalan', on);
    jarak = on ? Math.max(0, jalur.scrollWidth - innerWidth) : 0;
    rel.style.height = on ? `${innerHeight + jarak}px` : '';
    geser();
  };
  const geser = () => {
    if (!rel.classList.contains('is-jalan')) { jalur.style.transform = ''; return; }
    const q = Math.min(1, Math.max(0, -rel.getBoundingClientRect().top / Math.max(1, jarak)));
    jalur.style.transform = `translate3d(${-q * jarak}px,0,0)`;
  };
  addEventListener('scroll', geser, { passive: true });
  addEventListener('resize', pasang); document.fonts?.ready.then(pasang); pasang();
  // papan ketik: bawa karya yang mendapat fokus ke tengah layar
  jalur.addEventListener('focusin', (e) => {
    if (!rel.classList.contains('is-jalan') || !e.target.matches(':focus-visible')) return;
    $('.rel__layar', rel).scrollLeft = 0;
    const k = e.target.closest('article'), x = k.offsetLeft + k.offsetWidth / 2 - innerWidth / 2;
    const y = rel.getBoundingClientRect().top + scrollY + Math.min(jarak, Math.max(0, x));
    lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
  });
}

// Web: produk sungguhan dibuka di dalam halaman. Di HP dibuka di tab baru supaya gulir tidak terjebak.
const ruang = $('[data-demo-ruang]');
if (ruang) {
  const layar = $('[data-layar]', ruang), gambar = $('[data-demo-gambar]', ruang), mulai = $('[data-demo-mulai]', ruang);
  const ket = $('[data-demo-ket]', ruang), luar = $('[data-demo-luar]', ruang), tabs = $$('[data-demo]', ruang);
  let kini = tabs[0];
  tabs.forEach((t) => t.addEventListener('click', () => {
    kini = t; tabs.forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
    $('iframe', layar)?.remove(); layar.classList.remove('is-hidup');
    gambar.src = t.dataset.gambar; ket.textContent = t.dataset.ket; luar.href = t.dataset.demo;
  }));
  mulai.addEventListener('click', () => {
    if (innerWidth < 820) { window.open(kini.dataset.demo, '_blank', 'noopener'); return; }
    const f = document.createElement('iframe');
    f.src = kini.dataset.demo; f.title = `Demo ${kini.textContent}`; f.allow = 'fullscreen';
    layar.append(f); layar.classList.add('is-hidup'); f.focus();
  });
}
