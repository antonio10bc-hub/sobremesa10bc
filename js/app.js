(() => {
  const lista = document.getElementById('lista');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function pinta(filtro) {
    const juegos = window.JUEGOS.filter(j => filtro === 'todos' || j.modo === filtro);
    lista.innerHTML = juegos.map((j, i) => `${j.aparte && i ? '<hr class="corte" />' : ''}
      <article class="juego${i % 2 ? ' par' : ''} cinta-${esc(j.cinta)}" style="--i:${i}">
        <a class="ficha" href="${esc(j.url)}">
          <img class="ico" src="${esc(j.icono)}" alt="" width="72" height="72" loading="lazy" />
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

  // ---------- Vista previa ----------
  // El vídeo solo se descarga al abrirla, y se suelta al cerrarla
  const visor = document.getElementById('visor');
  const video = visor.querySelector('video');

  function abre(j) {
    visor.querySelector('h2').textContent = j.nombre;
    visor.querySelector('.jugar').href = j.url;
    video.setAttribute('aria-label', `Vista previa de ${j.nombre}`);
    video.poster = `${j.video}.webp`;
    video.src = `${j.video}.mp4`;
    visor.showModal();
    video.play().catch(() => {}); // si el navegador no deja, queda la portada y se toca para verlo
  }

  lista.addEventListener('click', e => {
    const b = e.target.closest('.ver');
    if (b) abre(window.JUEGOS.find(j => j.nombre === b.dataset.ver));
  });
  visor.addEventListener('click', e => {
    if (e.target === visor || e.target.closest('.cerrar')) visor.close();
    else if (e.target === video) video.paused ? video.play().catch(() => {}) : video.pause();
  });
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
