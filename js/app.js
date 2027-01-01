(() => {
  const lista = document.getElementById('lista');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const GENTE = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="7" cy="6.5" r="3.5"/><path d="M0 18c0-4 3-6.5 7-6.5s7 2.5 7 6.5z"/><path d="M13 3.2a3.5 3.5 0 0 1 0 6.6M15.5 12c2.7.7 4.5 3 4.5 6h-3.5"/></svg>';
  const RELOJ = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm1.2 4v4.5l3 1.8-1.2 2-4.2-2.5V5z"/></svg>';

  lista.innerHTML = window.JUEGOS.filter(j => !j.oculto).map((j, i) => `
      <article class="juego${i % 2 ? ' par' : ''} cinta-${esc(j.cinta)}" style="--i:${i}">
        <a class="ficha" href="${esc(j.url)}">
          ${j.banner ? `<video class="banner" muted loop playsinline disablepictureinpicture preload="none" width="800" height="400" poster="${esc(j.banner)}.webp" data-src="${esc(j.banner)}.mp4" aria-label="${esc(j.desc)}"></video>` : ''}
          <span class="ico${j.gesto ? ` ico-${esc(j.gesto)}` : ''}"${j.fondo ? ` style="background:${esc(j.fondo)}"` : ''}><img src="${esc(j.icono)}" alt="" width="72" height="72" loading="lazy" /></span>
          <div class="info">
            <h2>${esc(j.nombre)}</h2>
            <div class="datos">
              <span aria-label="${esc(j.jugadores)} jugadores">${GENTE}${esc(j.jugadores)}</span>
              <span>${RELOJ}${esc(j.duracion)}</span>
            </div>
          </div>
          <span class="jugar" aria-hidden="true">Jugar</span>
        </a>
      </article>`).join('');

  // ---------- Gestos de los iconos ----------
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const gesto = juego => { if (juego && !quieto.matches) juego.querySelector('.ico').classList.add('mueve'); };

  lista.addEventListener('animationend', e => e.target.closest('.ico')?.classList.remove('mueve'));
  lista.addEventListener('pointerover', e => { // con ratón, al entrar en la tarjeta
    const juego = e.target.closest('.juego');
    if (e.pointerType === 'mouse' && juego && !juego.contains(e.relatedTarget)) gesto(juego);
  });

  // De vez en cuando se mueve uno solo, de los que se ven y sin repetir
  let ultimo;
  setInterval(() => {
    if (document.hidden) return;
    const aLaVista = [...lista.querySelectorAll('.juego')].filter(el => {
      const r = el.querySelector('.ico').getBoundingClientRect();
      return el !== ultimo && r.top >= 0 && r.bottom <= innerHeight;
    });
    ultimo = aLaVista[Math.floor(Math.random() * aLaVista.length)];
    gesto(ultimo);
  }, 5000);

  // Safari en iPhone solo aplica :active si alguien escucha los toques
  document.addEventListener('touchstart', () => {}, { passive: true });

  lista.addEventListener('click', e => gesto(e.target.closest('.juego')));

  // ---------- Banners ----------
  // Cada vídeo se descarga al asomar su tarjeta y solo se mueve mientras se ve.
  // Con «reducir movimiento» o ahorro de datos se queda la portada.
  const ojo = new IntersectionObserver(vistos => vistos.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting || quieto.matches || navigator.connection?.saveData) return v.pause();
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {}); // si el navegador no deja, queda la portada
  }), { threshold: 0.4 });
  lista.querySelectorAll('.banner').forEach(v => { v.muted = true; ojo.observe(v); });
})();
