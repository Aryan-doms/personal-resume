(() => {
  // Block any accidental wheel/scroll bounce — strictly one locked screen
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

  // Toggle private client note for Ruciky Jewels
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
      await navigator.clipboard.writeText('acpatel2414@gmail.com');
      status.textContent = 'copied!';
    } catch {
      status.textContent = 'select to copy :)';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 2200);
  });
})();
