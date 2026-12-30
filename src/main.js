(() => {
  // Strictly one locked screen
  window.addEventListener('scroll', () => {
    if (window.scrollX !== 0 || window.scrollY !== 0) window.scrollTo(0, 0);
  }, { passive: true });

  // Peel & drag any sticker around the sketchbook page
  const stickers = Array.from(document.querySelectorAll('[data-drag]'));
  let topZ = 10;

  stickers.forEach((el) => {
    let drag = null;
    let dx = 0;
    let dy = 0;

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging', 'moved');
      el.style.zIndex = String(++topZ);
      drag = {
        id: e.pointerId,
        startX: e.clientX - dx,
        startY: e.clientY - dy,
        rot: Math.round(Math.random() * 14 - 7)
      };
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.1) rotate(${drag.rot}deg)`;
    });

    el.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      dx = e.clientX - drag.startX;
      dy = e.clientY - drag.startY;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.1) rotate(${drag.rot}deg)`;
    });

    function release(e) {
      if (!drag || drag.id !== e.pointerId) return;
      el.classList.remove('is-dragging');
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${drag.rot}deg)`;
      drag = null;
    }

    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('lostpointercapture', release);
  });

  // Instant, zero-lag real homepage snapshots inside the tilted Polaroid (desktop hover only)
  const peeks = {
    where: { img: './assets/preview-where.webp', cap: 'surat cafe guide · solo design & build', rot: '-2.2deg' },
    lition: { img: './assets/preview-lition.webp', cap: 'pocket audio player · solo concept & build', rot: '2deg' },
    sih: { img: './assets/preview-sih.webp', cap: 'smart india hackathon · ntro', rot: '-1.8deg' },
    jewels: { img: './assets/preview-jewels.webp', cap: 'client prototype · demo on request', rot: '2.4deg' },
    seven9: { img: './assets/preview-seven9.webp', cap: 'silvassa real estate · client site', rot: '-1.6deg' }
  };

  // Preload tiny WebP previews in background so first hover is instantaneous
  Object.values(peeks).forEach((p) => {
    if (p.img) {
      const preload = new Image();
      preload.src = p.img;
    }
  });

  const colLeft = document.querySelector('.col-left');
  const polaroid = document.getElementById('polaroid');
  const pMedia = document.getElementById('polaroid-media');
  const pCap = document.getElementById('polaroid-cap');
  const canHover = matchMedia('(hover: hover) and (min-width: 821px)');

  document.querySelectorAll('[data-peek]').forEach((row) => {
    const show = () => {
      if (!canHover.matches) return;
      const d = peeks[row.dataset.peek];
      if (!d) return;
      polaroid.style.setProperty('--peek-rot', d.rot);
      if (d.img) {
        pMedia.innerHTML = `<img src="${d.img}" alt="" class="${d.contain ? 'is-contain' : ''}">`;
      } else {
        pMedia.innerHTML = `<div class="polaroid-note">${d.note}</div>`;
      }
      pCap.textContent = d.cap;
      colLeft.classList.add('is-peeking');
      polaroid.classList.add('is-open');
    };
    const hide = () => {
      colLeft.classList.remove('is-peeking');
      polaroid.classList.remove('is-open');
    };
    row.addEventListener('pointerenter', show);
    row.addEventListener('pointerleave', hide);
    row.addEventListener('focusin', show);
    row.addEventListener('focusout', hide);
  });

  // Toggle private demo note for Ruciky Jewels
  const toggle = document.querySelector('.project-toggle');
  const note = document.getElementById('jewels-note');
  if (toggle && note) {
    toggle.addEventListener('click', () => {
      const open = note.hidden;
      note.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // One-click email copy
  const copyBtn = document.getElementById('copy-email');
  const status = document.getElementById('copied-note');
  let timer;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('acpatel2005@gmail.com');
      status.textContent = 'copied!';
    } catch {
      status.textContent = 'select to copy :)';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 2200);
  });
})();
