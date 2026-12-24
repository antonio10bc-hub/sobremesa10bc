(() => {
  const lista = document.getElementById('lista');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function pinta(filtro) {
    const juegos = window.JUEGOS.filter(j => filtro === 'todos' || j.modo === filtro);
    lista.innerHTML = juegos.map((j, i) => `${j.aparte && i ? '<hr class="corte" />' : ''}
      <article class="juego${i % 2 ? ' par' : ''} cinta-${esc(j.cinta)}" style="--i:${i}">
        <a class="ficha" href="${esc(j.url)}">
          <span class="ico${j.gesto ? ` ico-${esc(j.gesto)}` : ''}"><img src="${esc(j.icono)}" alt="" width="72" height="72" loading="lazy" /></span>
          <div class="info">
            <h2>${esc(j.nombre)}</h2>
            <p>${esc(j.desc)}</p>
            <div class="tags">
              <span class="tag">${esc(j.jugadores)} jugadores</span>
              <span class="tag">${esc(j.duracion)}</span>
              <span class="tag">${esc(j.modo)}</span>
            </div>
          </div>
          <span class="jugar" aria-hidden="true">Jugar ›</span>
        </a>
        ${j.video ? `<button class="ver" type="button" data-ver="${esc(j.nombre)}" aria-label="Míralo: vista previa de ${esc(j.nombre)}">Míralo</button>` : ''}
      </article>`).join('');
  }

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
    if (document.hidden || visor.open) return;
    const aLaVista = [...lista.querySelectorAll('.juego')].filter(el => {
      const r = el.querySelector('.ico').getBoundingClientRect();
      return el !== ultimo && r.top >= 0 && r.bottom <= innerHeight;
    });
    ultimo = aLaVista[Math.floor(Math.random() * aLaVista.length)];
    gesto(ultimo);
  }, 5000);

  // Safari en iPhone solo aplica :active si alguien escucha los toques
  document.addEventListener('touchstart', () => {}, { passive: true });

  // ---------- Vista previa ----------
  // El vídeo solo se descarga al abrirla, y se suelta al cerrarla
  const visor = document.getElementById('visor');
  const video = visor.querySelector('video');

  function abre(j) {
    visor.querySelector('h2').textContent = j.nombre;
    visor.querySelector('.jugar').href = j.url;
    video.setAttribute('aria-label', `Vista previa de ${j.nombre}`);
    visor.classList.remove('sale'); // por si el navegador lo cerró a mitad de la salida
    video.poster = `${j.video}.webp`;
    video.src = `${j.video}.mp4`;
    visor.showModal();
    video.play().catch(() => {}); // si el navegador no deja, queda la portada y se toca para verlo
  }

  const SALIDA = 180; // ms, como la animación de .visor.sale
  function cierra() {
    if (quieto.matches) return visor.close();
    if (visor.classList.contains('sale')) return;
    visor.classList.add('sale');
    setTimeout(() => { visor.classList.remove('sale'); visor.close(); }, SALIDA);
  }

  lista.addEventListener('click', e => {
    const b = e.target.closest('.ver');
    if (b) abre(window.JUEGOS.find(j => j.nombre === b.dataset.ver));
    else if (e.target.closest('.ficha')) gesto(e.target.closest('.juego'));
  });
  visor.addEventListener('click', e => {
    if (e.target === visor || e.target.closest('.cerrar')) cierra();
    else if (e.target === video) video.paused ? video.play().catch(() => {}) : video.pause();
  });
  visor.addEventListener('cancel', e => { e.preventDefault(); cierra(); }); // tecla Esc
  visor.addEventListener('close', () => {
    if (visor.open) return; // ya se ha abierto otra
    video.pause(); video.removeAttribute('src'); video.load();
  });

  document.querySelector('.filtros').addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    document.querySelectorAll('.chip').forEach(c => { c.classList.toggle('on', c === b); c.setAttribute('aria-pressed', c === b); });
    pinta(b.dataset.f);
  });

  pinta('todos');
})();
