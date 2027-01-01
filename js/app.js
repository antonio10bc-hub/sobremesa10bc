(() => {
  const lista = document.getElementById('lista');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const GENTE = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="7" cy="6.5" r="3.5"/><path d="M0 18c0-4 3-6.5 7-6.5s7 2.5 7 6.5z"/><path d="M13 3.2a3.5 3.5 0 0 1 0 6.6M15.5 12c2.7.7 4.5 3 4.5 6h-3.5"/></svg>';
  const RELOJ = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm1.2 4v4.5l3 1.8-1.2 2-4.2-2.5V5z"/></svg>';

  const V = 2; // versión de los banners: súbela al cambiar un vídeo o portada, que el móvil los guarda un día

  lista.innerHTML = window.JUEGOS.filter(j => !j.oculto).map((j, i) => `
      <article class="juego${i % 2 ? ' par' : ''} cinta-${esc(j.cinta)}" style="--i:${i}">
        <a class="ficha" href="${esc(j.url)}">
          ${j.banner ? `<video class="banner" muted loop playsinline disablepictureinpicture preload="none" width="640" height="320" poster="${esc(j.banner)}.webp?v=${V}" data-src="${esc(j.banner)}.mp4?v=${V}" aria-label="${esc(j.desc)}"></video>` : ''}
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
  // Primero se ven las portadas. Después los vídeos bajan de uno en uno (antes los que estén en pantalla)
  // y los de más abajo se guardan enteros, listos para cuando se llegue a ellos: así no se pelean por la conexión.
  // Con «reducir movimiento» o ahorro de datos se queda la portada.
  const banners = [...lista.querySelectorAll('.banner')], enPantalla = new Set();
  const mueve = v => { if (v.src && enPantalla.has(v) && !quieto.matches) v.play().catch(() => {}); else v.pause(); }; // si el navegador no deja, queda la portada
  const ojo = new IntersectionObserver(vistos => vistos.forEach(({ target: v, isIntersecting }) => {
    enPantalla[isIntersecting ? 'add' : 'delete'](v);
    mueve(v);
  }), { threshold: 0.4 });
  banners.forEach(v => { v.muted = true; ojo.observe(v); });

  async function bajaVideos() {
    const faltan = [...banners];
    while (faltan.length && !quieto.matches && !navigator.connection?.saveData) {
      const v = faltan.find(x => enPantalla.has(x)) || faltan[0];
      faltan.splice(faltan.indexOf(v), 1);
      if (enPantalla.has(v)) { // a la vista: se mueve mientras baja, y el siguiente espera a que este vaya sobrado
        const listo = new Promise(ok => { v.oncanplaythrough = v.onerror = ok; setTimeout(ok, 8000); });
        v.src = v.dataset.src;
        mueve(v);
        await listo;
        continue;
      }
      try {
        const r = await fetch(v.dataset.src);
        if (!r.ok) continue;
        v.src = URL.createObjectURL(await r.blob());
        mueve(v);
      } catch { /* sin conexión: se queda la portada */ }
    }
  }
  if (document.readyState === 'complete') bajaVideos(); else addEventListener('load', bajaVideos, { once: true });
})();
