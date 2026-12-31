// ui.js — Interaksi bersama semua halaman Zul Labs: mobile drawer, filter karya, pemutar lightbox, brief WA, reveal.
export const WA_NUMBER = '62895626932545';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

export function initSharedUI({ manageScroll = false } = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile drawer menu
  const burger = $('[data-burger]');
  const drawer = $('[data-drawer]');
  const closeBtn = $('[data-drawer-close]');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
    if (burger) burger.setAttribute('aria-expanded', String(open));
    if (open) closeBtn?.focus(); else burger?.focus();
  }
  burger?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false));
  $$('[data-drawer] a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  // 2. Filter kategori karya (di beranda)
  const filterBtns = $$('[data-filter]');
  const filterItems = $$('[data-cat]');
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      filterItems.forEach((item) => {
        const cats = (item.dataset.cat || '').split(/\s+/);
        const show = target === 'all' || cats.includes(target);
        item.classList.toggle('is-hidden', !show);
      });
    }));
  }

  // 3. Autoplay muted saat terlihat
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting && !reduced) {
      v.preload = 'metadata';
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }), { threshold: 0.25 });
  $$('video[data-autoplay]').forEach((v) => vio.observe(v));

  // 4. Cinema Lightbox player (putar dengan suara penuh)
  let lightbox = $('#zl-lightbox');
  if (!lightbox && $$('[data-play-src]').length) {
    lightbox = document.createElement('div');
    lightbox.id = 'zl-lightbox';
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.innerHTML = `
      <div class="lightbox__box">
        <div class="lightbox__top">
          <span class="lightbox__title" data-lb-title>Pratinjau Video</span>
          <button type="button" class="lightbox__close" data-lb-close>Tutup ✕</button>
        </div>
        <video class="lightbox__video" controls playsinline data-lb-video></video>
      </div>`;
    document.body.appendChild(lightbox);
  }
  const lbVideo = lightbox ? $('[data-lb-video]', lightbox) : null;
  const lbTitle = lightbox ? $('[data-lb-title]', lightbox) : null;
  let opener = null;
  function closeLightbox() {
    if (!lightbox || !lbVideo) return;
    lbVideo.pause();
    lbVideo.removeAttribute('src');
    lbVideo.load();
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    opener?.focus();
  }
  $$('[data-play-src]').forEach((btn) => btn.addEventListener('click', () => {
    if (!lightbox || !lbVideo) return;
    opener = btn;
    const src = btn.dataset.playSrc;
    const title = btn.dataset.playTitle || 'Pratinjau Karya Zul Labs';
    lbTitle.textContent = title;
    lbVideo.src = src;
    lbVideo.muted = false;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    lbVideo.play().catch(() => {});
    $('[data-lb-close]', lightbox)?.focus();
  }));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.closest('[data-lb-close]')) closeLightbox();
  });

  // Escape menutup drawer atau lightbox
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lightbox?.classList.contains('is-open')) closeLightbox();
    if (drawer?.classList.contains('is-open')) setDrawer(false);
  });

  // 5. Quick Brief WhatsApp Builder
  $$('[data-brief-form]').forEach((form) => {
    let selectedService = form.dataset.defaultService || 'Video Editing & Iklan AI';
    const chips = $$('[data-service-chip]', form);
    const nameInput = $('[name="nama"]', form);
    const noteInput = $('[name="text"]', form);

    chips.forEach((chip) => chip.addEventListener('click', () => {
      selectedService = chip.dataset.serviceChip;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
    }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = (nameInput?.value || '').trim();
      const kebutuhan = (noteInput?.value || '').trim();
      const lines = [
        'Halo Zul Labs, saya ingin konsultasi proyek:',
        `- Layanan: ${selectedService}`,
      ];
      if (nama) lines.push(`- Nama / Usaha: ${nama}`);
      if (kebutuhan) lines.push(`- Kebutuhan singkat: ${kebutuhan}`);
      lines.push('Mohon info estimasi harga dan jadwal pengerjaannya.');
      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
    });
  });

  // 6. Scroll reveal + navbar solid pada halaman non-beranda
  if (manageScroll) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    }), { rootMargin: '0px 0px -6% 0px' });
    $$('[data-r]').forEach((el, i) => {
      el.style.setProperty('--d', `${(i % 4) * 60}ms`);
      io.observe(el);
    });

    const nav = $('[data-nav]');
    let lastY = 0;
    const onScroll = () => {
      const y = scrollY;
      nav?.classList.toggle('is-solid', y > 32);
      nav?.classList.toggle('is-hidden', y > 240 && y > lastY + 3);
      if (y < lastY - 3) nav?.classList.remove('is-hidden');
      lastY = y;
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
  }
}

// Otomatis jalan untuk sub-halaman yang memuat ui.js langsung via data-auto-ui
if (document.documentElement.dataset.autoUi === '1') {
  initSharedUI({ manageScroll: true });
}
